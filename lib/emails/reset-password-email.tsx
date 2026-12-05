import { sendEmail } from "../email";
import { ResetPasswordEmailTemplate } from "@/components/email/reset-password-email";

export async function sendResetPasswordEmail({
  user,
  url,
  token,
}: {
  user: { id: string; email: string; name?: string | null };
  url: string;
  token: string;
}) {
  void token;
  await sendEmail({
    to: user.email,
    subject: "Reset your password",
    react: <ResetPasswordEmailTemplate
      userName={user.name ?? "there"}
      resetUrl={url}
    />,
  });
}
