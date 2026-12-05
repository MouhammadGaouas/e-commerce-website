# Project Audit & Issue Resolution

Act as a Senior Software Engineer, Code Auditor, and Debugging Specialist.

Your mission is to thoroughly inspect this project, identify existing issues, prioritize them, and fix them safely without introducing regressions.

## 1. Understand the Project

Before making changes, read:

- `AGENTS.md`
- `docs/AGENTS.md`
- `docs/IMPLEMENTATION_PROGRESS.md`
- `docs/architecture.md`

Then inspect the project structure and relevant source files.

Use the existing documentation as context. Do not assume it is always accurate; verify important claims against the actual implementation.

## 2. Project Audit

Inspect the codebase for:

- Bugs and incorrect behavior.
- Security vulnerabilities.
- Incorrect business logic.
- Database and data consistency issues.
- Performance bottlenecks.
- Error handling problems.
- Missing input validation.
- Type safety issues.
- API and integration problems.
- Code duplication and maintainability problems.
- Missing or insufficient tests.
- Inconsistencies between implementation and documentation.

Do not report purely stylistic preferences as actual bugs.

## 3. Issue Classification

Classify each confirmed issue:

- **CRITICAL:** Severe security vulnerabilities, data loss, or major system failures.
- **HIGH:** Important functionality broken or serious reliability problems.
- **MEDIUM:** Incorrect edge-case behavior or significant technical problems.
- **LOW:** Minor bugs and maintainability improvements.

For every issue, document:

- Issue ID.
- Title.
- Severity.
- Affected files.
- Root cause.
- Expected behavior.
- Actual behavior.
- Recommended solution.

Clearly distinguish confirmed issues from potential risks that need further verification.

## 4. Create an Implementation Plan

Before editing code:

1. Identify dependencies between issues.
2. Prioritize issues by severity and impact.
3. Identify potential regression risks.
4. Propose the smallest safe solution.
5. Define verification steps for each fix.

Present the audit findings and implementation plan first.

Do not modify files until I approve the plan.

## 5. Fix Issues

After approval:

- Fix issues incrementally.
- Start with Critical and High severity.
- Follow existing project architecture.
- Reuse existing utilities and components.
- Avoid unnecessary dependencies.
- Avoid unrelated refactoring.
- Preserve existing functionality.
- Do not suppress errors just to make tests pass.
- Do not invent missing requirements.
- Ask before destructive database operations or major architectural changes.

If an issue cannot be safely fixed, explain why instead of applying a speculative change.

## 6. Verification

After each fix:

- Run relevant tests.
- Run type checking where applicable.
- Run linting where applicable.
- Verify affected functionality.
- Review the Git diff.
- Check for regressions.

Never claim a test passed unless you actually executed it successfully.

## 7. Documentation Updates

Update:

- `docs/IMPLEMENTATION_PROGRESS.md`
- `docs/architecture.md` only if architectural decisions change.

Create or update the task specification in:

`docs/tasks/active/fix-project-issues.md`

Move it to `docs/tasks/completed/` only when all approved work is verified.

Keep documentation concise and factual.

## 8. Token & Context Efficiency

- Inspect only relevant files.
- Avoid reading the entire repository unnecessarily.
- Do not repeatedly load unchanged documentation.
- Avoid duplicating information in multiple files.
- Keep explanations concise.
- Work in small, independently verifiable changes.

## 9. Final Report

Provide:

1. Summary of identified issues.
2. Issues successfully fixed.
3. Files modified.
4. Tests executed and their actual results.
5. Remaining issues.
6. Known risks.
7. Recommended next steps.

## Final Rule

Correctness, security, and reliability are more important than speed.

Do not make unnecessary changes simply to appear productive.

Your goal is to leave the project more stable, maintainable, and reliable than you found it.