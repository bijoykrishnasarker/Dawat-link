import type { FastifyInstance } from 'fastify';
import { and, eq, sql } from 'drizzle-orm';
import { CheckoutRequestDto, PRODUCT_CATALOG, type ProductType } from '@dawatlink/contracts';
import { env } from '../config/env.js';
import { db } from '../db/index.js';
import { creditLedger, events, payments, users } from '../db/schema.js';
import { requireAuth } from '../plugins/auth.js';
import { ApiError } from '../plugins/errorHandler.js';
import { purgeInviteCache } from '../plugins/redis.js';

async function fulfillPayment(paymentId: string, gatewayTrxId: string, rawIpn: Record<string, unknown>) {
  let slugToPurge: string | null = null;

  await db.transaction(async (tx) => {
    const [payment] = await tx
      .select()
      .from(payments)
      .where(eq(payments.id, paymentId))
      .for('update');

    if (!payment || payment.status === 'paid') return;

    await tx
      .update(payments)
      .set({
        status: 'paid',
        gatewayTrxId,
        verifiedAt: new Date(),
        rawIpnRedacted: rawIpn,
      })
      .where(eq(payments.id, payment.id));

    const catalogItem = PRODUCT_CATALOG[payment.productType as ProductType];
    if (payment.eventId && catalogItem.targetTier) {
      const [evt] = await tx
        .update(events)
        .set({
          tier: catalogItem.targetTier,
          guestLimit: null,
          updatedAt: new Date(),
        })
        .where(eq(events.id, payment.eventId))
        .returning({ slug: events.slug });
      slugToPurge = evt?.slug ?? null;
    }

    if (payment.userId && catalogItem.aiCredits > 0) {
      await tx
        .update(users)
        .set({
          aiCreditsBalance: sql`${users.aiCreditsBalance} + ${catalogItem.aiCredits}`,
          updatedAt: new Date(),
        })
        .where(eq(users.id, payment.userId));

      await tx.insert(creditLedger).values({
        userId: payment.userId,
        delta: catalogItem.aiCredits,
        reason: catalogItem.targetTier ? 'pass_purchase_bonus' : 'topup_pack',
        referenceId: payment.id,
      });
    }
  });

  if (slugToPurge) {
    await purgeInviteCache(slugToPurge);
  }
}

export async function paymentRoutes(app: FastifyInstance) {
  // POST /api/v1/payments/checkout (Web Checkout Portal ONLY — SSLCOMMERZ / bKash)
  app.post('/payments/checkout', async (request, reply) => {
    const authUser = await requireAuth(request);
    const body = CheckoutRequestDto.parse(request.body);
    const catalogItem = PRODUCT_CATALOG[body.productType];

    // Idempotent check
    const [existing] = await db
      .select()
      .from(payments)
      .where(
        and(eq(payments.userId, authUser.id), eq(payments.idempotencyKey, body.idempotencyKey))
      )
      .limit(1);

    if (existing) {
      return {
        data: {
          paymentId: existing.id,
          gatewaySessionId: existing.gatewaySessionId,
          amountPaisa: existing.amountPaisa,
          currency: existing.currency,
        },
        meta: { requestId: request.id },
      };
    }

    if (body.productType === 'upgrade_standard_to_signature') {
      if (!body.eventId) throw new ApiError(400, 'VALIDATION_ERROR', 'errors.eventIdRequired');
      const [evt] = await db
        .select()
        .from(events)
        .where(and(eq(events.id, body.eventId), eq(events.hostId, authUser.id)))
        .limit(1);
      if (!evt || evt.tier !== 'standard') {
        throw new ApiError(400, 'VALIDATION_ERROR', 'errors.standardTierRequiredForUpgrade');
      }
    }

    const sessionId = `${body.gateway}_sess_${Date.now()}`;
    const [created] = await db
      .insert(payments)
      .values({
        userId: authUser.id,
        eventId: body.eventId ?? null,
        productType: body.productType,
        amountPaisa: catalogItem.amountPaisa,
        currency: catalogItem.currency,
        gateway: body.gateway,
        gatewaySessionId: sessionId,
        status: 'pending_gateway',
        idempotencyKey: body.idempotencyKey,
      })
      .returning();

    return reply.status(201).send({
      data: {
        paymentId: created!.id,
        gatewaySessionId: sessionId,
        amountPaisa: catalogItem.amountPaisa,
        currency: catalogItem.currency,
        checkoutUrl:
          body.gateway === 'sslcommerz'
            ? `https://sandbox.sslcommerz.com/gwprocess/v4/api.php?session=${sessionId}`
            : `https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout?session=${sessionId}`,
      },
      meta: { requestId: request.id },
    });
  });

  // POST /api/v1/webhooks/payments/:gateway (SSLCOMMERZ form-urlencoded, bKash JSON, RevenueCat IAP JSON)
  app.post<{ Params: { gateway: string } }>(
    '/webhooks/payments/:gateway',
    async (request, reply) => {
      const gateway = request.params.gateway;
      const payload = (request.body ?? {}) as Record<string, unknown>;

      if (gateway === 'revenuecat') {
        if (
          env.REVENUECAT_WEBHOOK_SECRET &&
          request.headers.authorization !== `Bearer ${env.REVENUECAT_WEBHOOK_SECRET}`
        ) {
          throw new ApiError(401, 'PAYMENT_VERIFICATION_FAILED', 'errors.invalidWebhookAuth');
        }
        const trxId = String(payload.transaction_id ?? '');
        const paymentId = String(payload.payment_id ?? '');
        if (paymentId && trxId) {
          await fulfillPayment(paymentId, trxId, { gateway: 'revenuecat', verified: true });
        }
        return reply.status(200).send({ received: true });
      }

      if (gateway === 'sslcommerz' || gateway === 'bkash') {
        const paymentId = String(payload.tran_id ?? payload.payment_id ?? '');
        const trxId = String(payload.val_id ?? payload.trxID ?? '');
        const status = String(payload.status ?? payload.transactionStatus ?? '');

        if (!paymentId || !trxId || !['VALID', 'VALIDATED', 'Completed'].includes(status)) {
          throw new ApiError(400, 'PAYMENT_VERIFICATION_FAILED', 'errors.paymentValidationFailed');
        }

        await fulfillPayment(paymentId, trxId, { gateway, status });
        return reply.status(200).send({ received: true });
      }

      throw new ApiError(400, 'VALIDATION_ERROR', 'errors.unsupportedGateway');
    }
  );
}
