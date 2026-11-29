# Implement Stock Management in My E-Commerce Website

Act as a senior full-stack developer. Implement a complete stock management feature in my existing e-commerce application.

## Tech Stack
- Next.js (App Router)
- TypeScript
- PostgreSQL
- Prisma 
- Tailwind CSS
- Better Auth (USER / ADMIN roles)

## 1. Analyze the Existing Project First
- Inspect the existing project structure, Prisma schema, authentication, authorization, product model, order system, and UI components.
- Reuse existing conventions, components, and architecture.
- Do not unnecessarily restructure or rewrite existing features.
- Do not introduce new dependencies unless absolutely necessary.
- Identify how products, orders, and stock are currently managed before implementing anything.

## 2. Admin Stock Management Dashboard
Create an admin-only stock management page with:

- Display all products with:
  - Product name
  - Product image
  - SKU (if available)
  - Current stock quantity
  - Stock status
  - Price
- Search products by name or SKU.
- Filter products by:
  - All products
  - In stock
  - Low stock
  - Out of stock
- Sort by stock quantity.
- Pagination if necessary.
- Provide a convenient way to update stock quantities.
- Make the UI responsive and consistent with the existing design.

## 3. Stock Status
Implement stock statuses:

- In Stock
- Low Stock
- Out of Stock

Use a configurable low-stock threshold instead of hardcoding it throughout the application.

Stock status must be derived from actual stock quantity rather than manually stored unless the existing architecture requires otherwise.

## 4. Stock Update Operations
Allow admins to:

- Add stock (restocking).
- Remove stock (manual adjustment).
- Set an exact stock quantity.

Validate all input server-side.

Prevent unauthorized users from modifying stock.

## 5. Prevent Overselling and Race Conditions
This is extremely important.

- Never rely solely on checking stock before updating it.
- Prevent concurrent purchases from causing negative stock or overselling.
- Use atomic database operations or transactions appropriately.
- When placing an order, ensure the requested quantity is available and decrement stock safely.
- If any operation fails, ensure the transaction rolls back.
- Ensure stock updates and order creation remain consistent.
- Review the existing order workflow and integrate inventory management without breaking it.

## 6. Order Integration
Integrate stock management into the existing order lifecycle.

- When an order is successfully placed, reserve or decrement stock according to the existing order workflow.
- Ensure stock is not deducted twice when orders are approved or processed.
- If an order is cancelled, restore stock only if it was previously deducted.
- Prevent restoring stock multiple times when an order is cancelled repeatedly or updated.
- Handle concurrent order operations safely.

## 7. API / Server Actions
Implement secure server-side operations using the existing project architecture.

- Admin-only stock adjustment operations.
- Stock overview retrieval.
- Server-side validation.
- Proper error handling.
- Authentication and authorization checks.
- Avoid trusting client-side input.

Use the existing validation patterns (Zod if already used) and existing server action/API conventions.

## 8. UI / UX
- Follow the existing design system.
- Use clean and modern UI.
- Provide loading states.
- Provide empty states.
- Provide error states.
- Provide success feedback.
- Use confirmation dialogs for destructive stock adjustments.
- Ensure accessibility and mobile responsiveness.

## 9. Database
Update the Prisma schema only when necessary.

- Add appropriate relations only if required.
- Use appropriate indexes.
- Maintain referential integrity.
- Create and apply the necessary Prisma migration using the existing project conventions.

## 10. Implementation Rules
- Do not mock data.
- Do not leave TODOs or placeholder implementations.
- Do not implement fake security checks.
- Do not duplicate existing functionality.
- Do not break existing authentication, checkout, products, orders, or admin features.
- Avoid overengineering.
- Keep code modular and maintainable.
- Follow the existing codebase conventions.

## 11. Final Verification
After implementation:

- Run TypeScript checks.
- Run linting if configured.
- Check Prisma schema and migration.
- Verify admin authorization.
- Verify stock adjustments.
- Verify order stock deduction.
- Verify cancellation restores stock only once.
- Verify concurrent orders cannot oversell.
- Fix any issues discovered.

Work incrementally. First analyze the codebase and explain your implementation plan briefly, then implement the feature. At the end, provide a summary of files changed, database changes, implemented features, and any remaining issues.