import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const EMAIL_FROM = process.env.EMAIL_FROM || "ModernStore <onboarding@resend.dev>";

export async function sendEmail({
  to,
  subject,
  react,
  html,
}: {
  to: string;
  subject: string;
  react?: React.ReactElement;
  html?: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.error("[email] RESEND_API_KEY is not configured; skipping email send");
    return { skipped: true };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM,
      to,
      subject,
      react,
      html,
    });

    if (error) {
      throw new Error(`Resend error: ${error.message}`);
    }

    return data;
  } catch (err) {
    console.error("[email] failed to send email:", err);
    throw err;
  }
}
