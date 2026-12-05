# Feature: Implement Email Verification with Better Auth, Prisma & Resend

You are a senior full-stack engineer working on an existing Next.js application.

Your task is to implement a complete, production-ready email verification system using:

- Better Auth for authentication and verification.
- Prisma for database persistence.
- Resend for transactional email delivery.
- Next.js App Router for frontend and server-side integration.
- TypeScript for type safety.

## 1. First: Analyze the Existing Project

Before making changes, inspect:

- Better Auth configuration.
- Better Auth client configuration.
- Prisma schema and database adapter.
- Registration and login implementation.
- Existing authentication components.
- Middleware/proxy and protected routes.
- Environment variables.
- Existing email-related functionality.

Do not assume the project structure or replace existing implementations.

Identify potential conflicts and produce a short implementation plan.

## 2. Implementation Requirements

### A. Resend Integration

- Install Resend only if it is not already installed.
- Create a reusable server-side email service.
- Initialize Resend using environment variables.
- Configure a verified sender address.
- Handle delivery errors properly.
- Never expose the Resend API key to the client.

Environment variables:

RESEND_API_KEY=
EMAIL_FROM=

### B. Better Auth Configuration

Configure Better Auth email verification:

- Require email verification for email/password authentication.
- Send verification emails automatically after registration.
- Configure verification token expiration.
- Implement the verification email callback using Resend.
- Configure the verification success redirect.
- Handle expired and invalid tokens.
- Use Better Auth's built-in verification functionality.

Do not implement a separate custom token-generation system.

### C. Prisma Integration

Inspect the existing Prisma schema.

- Ensure the User model has the required emailVerified field.
- Ensure the verification model matches Better Auth's requirements.
- Preserve existing user relations and fields.
- Avoid duplicate models or unnecessary schema changes.
- Run migrations only when necessary and after reviewing the changes.

### D. Registration Flow

After successful registration:

1. Create the user.
2. Keep emailVerified false.
3. Trigger the verification email.
4. Redirect the user to a check-email page.
5. Provide clear feedback.

### E. Verification Flow

Implement the complete verification experience:

- Handle verification links using Better Auth.
- Display successful verification.
- Handle expired links.
- Handle invalid links.
- Handle already-used links.
- Redirect verified users appropriately.

### F. Resend Verification Email

Implement a resend verification feature.

Requirements:
- Use Better Auth's client API.
- Validate the email input.
- Display loading and success states.
- Handle errors.
- Prevent repeated requests through appropriate rate limiting.
- Do not reveal whether an email address belongs to an existing account.

### G. Access Protection

Ensure unverified users cannot access features that require a verified account.

Check:
- Dashboard.
- Protected pages.
- Server actions.
- Sensitive API routes.
- Order creation and other sensitive operations.

Enforce restrictions server-side, not only through frontend redirects.

Preserve existing authorization and admin-role checks.

## 3. Frontend Requirements

Create or update the necessary pages and components.

Suggested pages:

- /check-email
- /verify-email

Suggested components:

- VerificationStatus
- ResendVerificationButton

UI requirements:

- Responsive design.
- Follow the existing project's design system.
- Consistent loading states.
- Clear success and error messages.
- Accessible forms and buttons.
- No unnecessary dependencies.

## 4. Security Requirements

- Never trust emailVerified values sent by the client.
- Use Better Auth's verification mechanism.
- Never expose verification tokens in application logs.
- Apply appropriate rate limiting.
- Avoid account enumeration.
- Keep secrets server-side.
- Validate redirect URLs to prevent open redirects.
- Preserve existing authentication sessions and security settings.

## 5. Testing

Verify the following scenarios:

1. New user registration.
2. Verification email delivery.
3. Successful email verification.
4. Database emailVerified update.
5. Login attempt before verification.
6. Login after verification.
7. Resending verification emails.
8. Expired verification links.
9. Invalid verification links.
10. Reusing verification links.
11. Resend delivery failure.
12. Accessing protected pages without verification.
13. Accessing protected API routes without verification.

Use the project's existing testing tools where available.

## 6. Engineering Rules

- Follow existing architecture and naming conventions.
- Use TypeScript strictly.
- Keep code modular and maintainable.
- Avoid unnecessary abstractions.
- Avoid duplicating Better Auth functionality.
- Do not break existing registration or login.
- Do not modify unrelated features.
- Do not silently change database structures.
- Consult official Better Auth, Prisma, and Resend documentation when needed.

## 7. Execution Strategy

Work incrementally:

Phase 1: Project audit.

Phase 2: Resend integration.

Phase 3: Better Auth configuration.

Phase 4: Prisma compatibility and migrations.

Phase 5: Registration and verification UI.

Phase 6: Resend verification functionality.

Phase 7: Server-side access protection.

Phase 8: Testing and bug fixing.

After each phase:

- Explain what changed.
- List modified and created files.
- Run relevant checks.
- Report errors.
- Update implementation progress.

Do not skip phases or mark unfinished work as complete.

## 8. Documentation

Update the project's documentation with:

- Required environment variables.
- Resend domain and sender configuration.
- Email verification workflow.
- Setup instructions.
- Testing instructions.

## Final Deliverable

Provide:

1. Implementation summary.
2. Modified and created files.
3. Database changes.
4. Environment variables required.
5. Tests performed and their results.
6. Remaining issues or limitations.

Start by auditing the existing project. Do not modify files until the audit and implementation plan are presented and approved.