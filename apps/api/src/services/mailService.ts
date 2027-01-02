import nodemailer, { type Transporter } from 'nodemailer';
import { env } from '../config/env.js';

export type OtpPurpose = 'verify_email' | 'reset_password';

export interface SendOtpEmailArgs {
  to: string;
  fullName: string;
  code: string;
  purpose: OtpPurpose;
}

export type SendOtpEmailFn = (args: SendOtpEmailArgs) => Promise<void>;

let cachedTransporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (!env.SMTP_USER || !env.SMTP_PASS) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
  }
  return cachedTransporter;
}

export async function sendOtpEmail({
  to,
  fullName,
  code,
  purpose,
}: SendOtpEmailArgs): Promise<void> {
  const transporter = getTransporter();
  const isReset = purpose === 'reset_password';
  const subject = isReset
    ? 'DawatLink — Password Reset Verification Code'
    : 'DawatLink — Verify Your Email Address';
  const headline = isReset ? 'Reset your DawatLink password' : 'Verify your Gmail address';
  const intro = isReset
    ? 'Use the 6-digit code below to set a new password for your DawatLink account.'
    : 'Welcome to DawatLink! Enter the 6-digit verification code below to activate your account.';

  if (!transporter) {
    if (env.NODE_ENV === 'production') {
      throw new Error('SMTP_USER and SMTP_PASS must be configured in production');
    }
    console.info(`[mailService:dev] OTP email for ${to} (${purpose}) prepared — configure SMTP_USER/SMTP_PASS for live delivery`);
    return;
  }

  const safeName = fullName.replace(/[<>&"]/g, '');
  const html = `
    <div style="font-family:Georgia,serif;max-width:460px;margin:0 auto;padding:28px;border:1px solid #E5D4B8;border-radius:16px;background:#FFFDF9;color:#3B181A;">
      <div style="text-align:center;font-size:12px;letter-spacing:3px;font-weight:700;color:#8A1B27;">DAWATLINK</div>
      <h2 style="text-align:center;margin:14px 0 8px;color:#5A1418;">${headline}</h2>
      <p style="font-size:14px;line-height:1.6;color:#5C3A2E;">Hi ${safeName || 'there'},</p>
      <p style="font-size:14px;line-height:1.6;color:#5C3A2E;">${intro}</p>
      <div style="margin:24px 0;padding:16px;text-align:center;background:#FAF1E3;border:1px dashed #8A1B27;border-radius:12px;font-size:32px;font-weight:700;letter-spacing:10px;color:#8A1B27;">
        ${code}
      </div>
      <p style="font-size:12px;color:#7A5A4E;text-align:center;">This code expires in 10 minutes. If you did not request this, you can safely ignore this email.</p>
    </div>
  `;

  await transporter.sendMail({
    from: env.SMTP_FROM || env.SMTP_USER,
    to,
    subject,
    text: `${headline}\n\nYour DawatLink 6-digit code is: ${code}\nThis code expires in 10 minutes.`,
    html,
  });
}
