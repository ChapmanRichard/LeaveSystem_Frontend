# AskLeave 前端复用技能库（映射工作区最新 Skills）
# AskLeave Frontend Reuse Skill Library (Mapped to the Latest Workspace Skills)

> Note: the latest available Skills are based on the workspace root `skills/` directory. This document maintains the mapping of “frontend scenario -> external skills directory” and no longer uses `.github/skills` as the primary index.

## Skill 1: API Interface Contract Implementation Skill

- Corresponding latest Skill: `skills/asl-general-api-contract-implementation/`

### Rules
- API files are uniformly placed in `src/api` and split by business domain, such as `leaveRequestApi.ts` and `approvalApi.ts`.
- Requests are sent only through `httpClient`; do not use axios directly in business code.
- Each API function does only one thing: send the request and return `response.data` (or `void`).
- Request/response types must use DTOs or Payloads defined in `src/api/types.ts`.
- URLs must have clear semantics; action-oriented APIs use subpaths such as `/submit`, `/cancel`, and `/decision`.

### Workflow
1. Add business DTOs, Payloads, and enums in `src/api/types.ts`.
2. Add and export functions in the corresponding business API file.
3. Use `httpClient.get/post/put/delete` and set accurate generics.
4. In pages or Hooks, only consume exported typed API functions; do not write request details.
5. If joint debugging is involved, prioritize keeping mock paths consistent with production paths.

### Reference Cases
- Refer to `src/api/leaveRequestApi.ts`:
  - `getLeaveRequests`
  - `createLeaveRequest`
  - `postManagerDecision`
- Refer to `src/api/httpClient.ts`: unified token and `X-Mock-User-Id` injection.

### Validation Checklist
- [ ] Do all newly added API functions return explicit types?
- [ ] Is there no direct axios call in pages?
- [ ] Are URLs and business action names readable?
- [ ] Do all requests go through `httpClient`?
- [ ] Can error objects be handled by the unified `ApiError`?

---

## Skill 2: React Query Business Hook Composition Skill

- Corresponding latest Skill: `skills/asl-general-react-query-hook-composition/`

### Rules
- Place Hooks in `src/hooks` and name them `useXxx`.
- Export Query Keys as constants to ensure reuse across modules.
- `useQuery` is responsible for reads, and `useMutation` is responsible for writes.
- After a successful write operation, precisely invalidate related Query Keys.
- Hooks return structured result objects externally (`xxxQuery`, `xxxMutation`).

### Workflow
1. Define Query Key constants (`as const`).
2. Connect API functions to implement queries.
3. Create mutations for create/update/delete/state-transition operations.
4. Execute the cache invalidation strategy uniformly in `onSuccess`.
5. Export return interface types to keep page consumption stable.

### Reference Cases
- `src/hooks/useEmployeeLeave.ts`: same-domain CRUD + submit/cancel/reopen.
- `src/hooks/useManagerApproval.ts`: after approval, invalidate multiple dashboard/balance/log caches together.

### Validation Checklist
- [ ] Are Query Keys centrally declared and exported?
- [ ] Is cache invalidation complete after changes, with no stale data?
- [ ] Do pages only use Hooks rather than directly composing mutations?
- [ ] Are Hook return values named consistently and clearly?
- [ ] Are mutation input/output types complete under TypeScript?

---

## Skill 3: Service-Layer Business Orchestration and Message Encapsulation Skill

- Corresponding latest Skill: `skills/asl-general-service-orchestration/`

### Rules
- Put complex business actions in `src/services`, not directly in page components.
- Services are responsible for business semantics and result summary copy, not UI state.
- Service inputs and outputs must be strongly typed.
- The page layer only consumes service results and triggers toast/modal display.

### Workflow
1. Extract reusable business call combinations from pages.
2. Add service functions in `src/services` and chain APIs inside them.
3. Return a `message + result` structure to facilitate unified page feedback.
4. Replace raw calls in pages with service calls.
5. Verify that the same business logic can be reused across multiple pages.

### Reference Cases
- `src/services/approvalService.ts`:
  - `executeBulkAction`
  - `submitRejectReason`

### Validation Checklist
- [ ] Has repeated business composition logic been removed from pages?
- [ ] Does the service return a business summary that can be displayed directly?
- [ ] Are UI component references not brought into services?
- [ ] Can the same service be reused by multiple pages?
- [ ] Is the copy consistent with the action semantics (approve/reject/return)?

---

## Skill 4: Page Orchestration and Interaction State Machine Skill

- Corresponding latest Skill: `skills/asl-general-page-orchestration-state-machine/`

### Rules
- Page components only perform orchestration: data reading, event binding, and layout composition.
- Forms, modals, row actions, statistic cards, and calendar filtering maintain one-way data flow.
- Use pure functions or `useMemo` for complex calculations to avoid side effects during rendering.
- Error prompts are handled uniformly through extraction functions such as `extractErrorMessage`.

### Workflow
1. Define page UI state, such as `open`, `editing`, and `selectedDate`.
2. Call business Hooks to obtain query/mutation.
3. Extract calculation functions, such as work-hour calculation and filtering logic.
4. Bind form field linkage and action button states.
5. Connect all asynchronous actions to toast success/failure feedback.

### Reference Cases
- `src/pages/EmployeeLeavePage.tsx`:
  - Create/edit modal
  - Automatic work-hour calculation
  - Calendar date filtering for history records
  - Multi-state buttons (Edit/Delete/Submit/Cancel/Reopen)

### Validation Checklist
- [ ] Does the page only orchestrate and not directly implement requests?
- [ ] Are key state transitions predictable (open/close/reset)?
- [ ] Can calculation logic be tested independently?
- [ ] Are exception prompts unified and readable?
- [ ] Do action button disabling conditions comply with business rules?

---

## Skill 5: Routing and Role Authorization Guard Skill

- Corresponding latest Skill: `skills/asl-general-route-role-guard/`

### Rules
- Routes are centralized in `src/router/AppRouter.tsx`.
- Role guards are implemented uniformly through the `RoleRoute` component.
- Unauthenticated or unauthorized users are uniformly redirected to the home page.
- Only business pages are guarded; public pages are unaffected.

### Workflow
1. Add the page route in the router file.
2. Define the allowed role list (`allow`).
3. Wrap restricted page elements with `RoleRoute`.
4. Verify the three states: loading, authorized, and unauthorized.
5. Add fallback 404 and compatibility redirects, such as `/home -> /`.

### Reference Cases
- `src/router/AppRouter.tsx`:
  - `employee/leave` is employee-only
  - `manager/approvals` is manager-only
  - `admin/balances` is admin-only

### Validation Checklist
- [ ] Are all restricted pages guarded?
- [ ] Does unauthorized access redirect consistently?
- [ ] Does the loading state have visible feedback?
- [ ] Are public pages unaffected by guards?
- [ ] Are route paths consistent with the side navigation?

---

## Skill 6: Encapsulated UI Component Reuse First Skill (Rust-Red)

- Corresponding latest Skill: `skills/asl-general-ui-component-reuse-rust-red/`

### Rules
- Prefer using encapsulated components exported from `src/components/ui` in pages.
- Form controls must preferably use `AppFormField/AppInput/AppSelect/AppDateRangePicker/AppInputNumber/AppTextArea`.
- The visual language follows the Rust-Red industrial standard: `rounded-sm/rounded-md`, `stone` backgrounds and borders, and rust red for key actions.
- Use `duration-200` uniformly for interaction animations to avoid inconsistent effects.

### Workflow
1. Select existing components from `src/components/ui/index.ts`.
2. Compose pages from existing components first; add new encapsulated components only when necessary.
3. Follow design tokens for styling; do not scatter temporary colors in pages.
4. Unify empty-state, result-state, and confirmation modal interaction components.
5. Perform one UI consistency inspection (tone/border/radius/readability).

### Reference Cases
- `src/pages/EmployeeLeavePage.tsx`: AppCard + AppMetricCard + AppTable + AppFormField series.
- `src/components/ui/index.ts`: unified export and reuse entry point.
- `docs/rust-red-ui-standards.md`: brand standards baseline.

### Validation Checklist
- [ ] Were encapsulated components bypassed in favor of raw controls?
- [ ] Do colors, borders, and radius comply with the Rust-Red standard?
- [ ] Are interaction states (hover/focus/active/disabled) unified?
- [ ] Does the page maintain enterprise-grade high-contrast readability?
- [ ] Are there no style fallbacks after build?

---

## Skill 7: Form Validation and Derived-Field Linkage Skill

- Corresponding latest Skill: `skills/asl-general-form-validation-derived-fields/`

### Rules
- Define a TypeScript interface for the form model first, such as `LeaveFormValues`.
- Put required, range, and business constraints into both `Form` rules and button disabling conditions as dual guards.
- Use linked calculations to automatically write derived fields, such as leave duration, to avoid manual input deviations.
- Business threshold exceptions are displayed through explicit Alerts.

### Workflow
1. Define form value types and default values.
2. Bind `Form.useWatch` to watch key fields.
3. Trigger derived calculation functions when dates/modes change.
4. Write derived values back to controlled fields, such as `durationDays`.
5. Control Save/Submit availability based on validation results.

### Reference Cases
- `src/pages/EmployeeLeavePage.tsx`:
  - `calculateWorkdayDuration`
  - `durationMode + dateRange` linkage
  - Disable save and show an alert when annual leave quota is insufficient

### Validation Checklist
- [ ] Is the form type definition complete?
- [ ] Do derived fields avoid NaN/empty-value submissions?
- [ ] Can both required and business rules block invalid submissions?
- [ ] Are validation prompts clear?
- [ ] Do edit mode and create mode share the same rule set?

---

## Skill 8: Pre-Delivery Consistency Validation Skill

- Corresponding latest Skill: `skills/asl-general-delivery-consistency-validation/`

### Rules
- After every feature change, type checking and build validation must be executed.
- Perform at least one manual regression pass for key business paths.
- Validation covers data flow, permissions, UI standards, and exception handling.
- When issues are found, prioritize fixing architecture-level reuse points to avoid page-local patches.

### Workflow
1. Run static validation (TypeScript/ESLint/Build).
2. Regress core flows by role (employee/manager/admin).
3. Check consistency between Query cache updates and page refreshes.
4. Check Rust-Red UI consistency.
5. Record risks and pending test points to form delivery notes.

### Reference Cases
- Typical command: `npm run build`
- Typical flow: employee submits a leave request -> manager approves -> employee list and balance update together

### Validation Checklist
- [ ] Build passes with no new type errors.
- [ ] Main flows for all three roles can be completed.
- [ ] Page data is consistent after cache invalidation.
- [ ] Error paths have clear feedback (toast/alert).
- [ ] UI standards checks pass (tone, radius, border, readability).

---

## Usage Recommendations (Implementation Approach)
- Use this file as the project-level skill handbook. When adding a new page, match the closest Skill before coding.
- PR descriptions are recommended to reference “Skill number + validation checklist results” to improve review efficiency.
- If automatic invocation is needed, prefer referencing the corresponding directories under the workspace root `skills/` rather than old copies under `.github/skills`.
