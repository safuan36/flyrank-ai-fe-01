# Claude Code Project Instructions

## Project

This repository is part of the FlyRank AI internship FE-01 assignment.

The purpose of this project is to demonstrate an AI-assisted development workflow using Git, GitHub, and Claude Code.

## Tech Stack

* Node.js
* React
* Vite
* Vitest
* React Testing Library
* Git
* GitHub
* Markdown
* VS Code
* Claude Code / Codex

## Development Conventions

* Keep the project simple and beginner-friendly.
* Use clear and descriptive names.
* Keep documentation concise and accurate.
* Do not introduce unnecessary dependencies.
* Follow Conventional Commits for Git commit messages.
* Do not commit secrets, API keys, passwords, or `.env` files.
* Review changes before committing them.
* Keep the README up to date when project structure or workflow changes.

## Project-Specific Form Rules

1. Every form control must have a clear, programmatically associated label.

2. Validation errors must be associated with their controls using appropriate ARIA attributes such as `aria-invalid` and `aria-describedby`.

3. Radio-button groups must use semantic `fieldset` and `legend` elements and native keyboard behavior.

4. Form features must have automated tests covering empty/invalid submission, valid submission, and repeated valid submissions where applicable.

5. Before considering a form feature complete, run the automated tests, production build, and `git diff --check`.

6. Responsive forms must be tested at narrow viewport sizes and must not introduce horizontal overflow.

7. Keyboard navigation and visible focus states must be checked during manual accessibility review.

## AI-Assisted Development Workflow

When using an AI coding assistant:

1. Understand the existing project structure before making changes.
2. For substantial features, use a plan/explore/implement/verify workflow.
3. Provide explicit requirements, constraints, examples, and verification steps.
4. Review the generated diff instead of accepting changes blindly.
5. Run tests and build verification after implementation.
6. Investigate and fix failures before considering the task complete.
7. Avoid unnecessary modifications and preserve existing project conventions.

## Git Commit Convention

Use the Conventional Commits format:

`type: description`

Examples:

* `docs: add project README`
* `chore: add project configuration`
* `feat: implement responsive settings form`

## AI Assistant Behavior

When working on this repository:

1. Explain important changes when appropriate.
2. Preserve existing project conventions.
3. Review changes before completing a task.
4. Keep documentation clear and beginner-friendly.
5. Prefer verified behavior over assumptions about generated code.
