---
name: asl-general-ui-component-reuse-rust-red
description: Prefer reusing encapsulated components from src/components/ui in AskLeave and follow the Rust-Red industrial visual standards
---

# Encapsulated UI Component Reuse First Skill (Rust-Red)

## Rules
- Prefer using encapsulated components exported from src/components/ui.
- For form components, prefer AppFormField/AppInput/AppSelect/AppDateRangePicker/AppInputNumber/AppTextArea.
- The visual style follows the Rust-Red standards: rounded-sm/rounded-md, stone backgrounds and borders, and rust red for key actions.
- Use duration-200 consistently for interaction animations.

## Workflow
1. First choose reusable components from src/components/ui/index.ts.
2. Compose pages from existing components first; add new encapsulated components only when necessary.
3. Style according to design tokens; do not write temporary color systems in pages.
4. Unify empty states, result states, and confirmation interactions.
5. Perform a UI consistency inspection: tone, borders, radius, and readability.

## Reference Cases
- src/pages/EmployeeLeavePage.tsx: AppCard, AppMetricCard, AppTable, and AppFormField series.
- docs/rust-red-ui-standards.md: visual standards.

## Validation Checklist
- [ ] Were encapsulated components reused first?
- [ ] Do tone, borders, and radius comply with Rust-Red?
- [ ] Are hover/focus/active/disabled states consistent?
- [ ] Does information readability meet the standard?
- [ ] Are there no abnormal style fallbacks after build?
