---
name: asl-general-page-orchestration-state-machine
description: Implement maintainable interaction orchestration and a unified page state container at the AskLeave page layer, preserving one-way data flow and predictable behavior
---

# Page Orchestration and Interaction State Machine Skill

## Rules
- The page layer only performs orchestration and does not implement requests.
- Forms, modals, row actions, and filters follow one-way data flow.
- Use pure functions or useMemo for complex calculations.
- Exception copy is handled through a unified error extraction function.
- Page state must preferably be orchestrated through AppPageStateShell or an equivalent unified container, covering loading, empty, error, success, and unauthorized.

## Workflow
1. Define page UI state, such as open, editing, and selectedDate.
2. Determine page state before rendering (loading / empty / error / success / unauthorized / ready), preferably by integrating AppPageStateShell.
3. Call business Hooks to obtain query/mutation.
4. Extract calculation functions and filtering logic.
5. Bind field linkage and button disabling conditions.
6. Connect asynchronous actions to unified success/failure feedback.

## Reference Cases
- src/pages/EmployeeLeavePage.tsx: create/edit modal, work-hour calculation, calendar filtering, and multi-state row actions.

## Validation Checklist
- [ ] Does the page keep only orchestration responsibilities?
- [ ] Is page state centrally handled through a unified page state container?
- [ ] Are state transitions predictable?
- [ ] Can calculation logic be independently reused/tested?
- [ ] Are exception prompts unified?
- [ ] Do button disabling rules match the business?
