import { sendEmail } from "../email";
import { VerificationEmailTemplate } from "@/components/email/verification-email";

export async function sendVerificationEmail({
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
    subject: "Verify your email address",
    react: <VerificationEmailTemplate
      userName={user.name ?? "there"}
      verificationUrl={url}
    />,
  });
}
