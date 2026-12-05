import * as React from "react";

export function VerificationEmailTemplate({
  userName,
  verificationUrl,
}: {
  userName: string;
  verificationUrl: string;
}) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1.6, color: "#111" }}>
      <h1 style={{ color: "#FF6B00" }}>Verify your email address</h1>
      <p>Hi {userName},</p>
      <p>
        Thanks for creating an account with ModernStore. Please verify your email
        address by clicking the button below:
      </p>
      <p>
        <a
          href={verificationUrl}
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
          Verify Email
        </a>
      </p>
      <p>
        If you did not create this account, you can ignore this email.
        <br />
        This link expires in 1 hour.
      </p>
    </div>
  );
}
