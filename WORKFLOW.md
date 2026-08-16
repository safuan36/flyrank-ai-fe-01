# AI-Assisted Workflow Comparison

## Round 1: Vague Prompt

Round 1 was intentionally created with a single vague prompt and minimal direction. It took approximately 1 minute and 4 seconds. The resulting implementation was already fairly complete: `src/components/SettingsForm.jsx` handled display-name and email validation, theme/language preferences, notification checkboxes, reset behavior, and `localStorage` persistence. It also included labels, `aria-invalid`, `aria-describedby`, and status/alert messaging. However, there were no automated tests documenting the expected behavior.

## Round 2: Precise Prompt and Verification

Round 2 used a fresh session and a precise implementation request with constraints, accessibility requirements, and explicit verification. Codex produced a more focused settings form directly in `src/App.jsx`, with inline validation, a notification radio group, accessible field associations, visible focus states, and responsive styling. It also added Vitest and React Testing Library tests. Four tests covered empty submission, invalid-email/live-error behavior, valid submission, and repeated valid submissions. Verification included `npm.cmd test`, `npm.cmd run build`, `git diff --check`, and manual responsive and keyboard testing.

## Comparison

The main correctness difference was scope. Round 1 supported persistence, reset, multiple preferences, and two notification checkboxes, while Round 2 focused on the requested validation workflow and notification preference. Round 2 added validation for the notification choice and tested repeated successful submissions. Accessibility was stronger and more explicitly reviewed in Round 2 through semantic radio controls using fieldset/legend, visible focus styles, and keyboard testing, although Round 1 already had useful labels and ARIA error associations.

Round 2 required more review effort: it took about 9 minutes 52 seconds compared with Round 1's 1 minute 4 seconds. However, that time included automated tests, build verification, accessibility review, manual testing, and fixing an AI mistake. Codex initially lacked test DOM cleanup between tests, which caused duplicate-label failures. The issue was identified and fixed before completion.

The diff shows that Round 2 was not simply a larger or universally better version. It removed Round 1's localStorage persistence and reset behavior while adding stronger automated verification and a more focused implementation. The precise workflow therefore increased upfront effort but made correctness and review much more explicit and repeatable.
