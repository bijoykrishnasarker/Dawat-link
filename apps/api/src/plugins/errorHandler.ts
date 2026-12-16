import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
import type { ErrorCodeType } from '@dawatlink/contracts';

export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: ErrorCodeType,
    public readonly messageKey: string,
    public readonly fieldErrors?: Record<string, string[]>
  ) {
    super(messageKey);
    this.name = 'ApiError';
  }
}

export function errorHandler(
  error: FastifyError | ApiError | ZodError,
  request: FastifyRequest,
  reply: FastifyReply
) {
  if (error instanceof ApiError) {
    return reply.status(error.statusCode).send({
      error: {
        code: error.code,
        messageKey: error.messageKey,
        ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
      },
      requestId: request.id,
    });
  }

  if (error instanceof ZodError) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of error.issues) {
      const key = issue.path.join('.') || 'body';
      fieldErrors[key] = fieldErrors[key] ?? [];
      fieldErrors[key].push(issue.message);
    }
    return reply.status(400).send({
      error: {
        code: 'VALIDATION_ERROR' satisfies ErrorCodeType,
        messageKey: 'errors.validationFailed',
        fieldErrors,
      },
      requestId: request.id,
    });
  }

  request.log.error(error);
  return reply.status(500).send({
    error: {
      code: 'INTERNAL_ERROR' satisfies ErrorCodeType,
      messageKey: 'errors.internal',
    },
    requestId: request.id,
  });
}
