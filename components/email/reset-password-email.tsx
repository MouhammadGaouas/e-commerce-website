import * as React from "react";

export function ResetPasswordEmailTemplate({
  userName,
  resetUrl,
}: {
  userName: string;
  resetUrl: string;
}) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1.6, color: "#111" }}>
      <h1 style={{ color: "#FF6B00" }}>Reset your password</h1>
      <p>Hi {userName},</p>
      <p>
        You requested a password reset for your ModernStore account. Click the
        button below to set a new password:
      </p>
      <p>
        <a
          href={resetUrl}
          style={{
            display: "inline-block",
            background: "#FF6B00",
            color: "#fff",
            textDecoration: "none",
            padding: "10px 20px",
            borderRadius: 6,
            fontWeight: "bold",
          }}
        >
          Reset Password
        </a>
      </p>
      <p>
        If you did not request this, you can ignore this email.
        <br />
        This link expires in 1 hour.
      </p>
    </div>
  );
}
