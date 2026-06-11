---
name: asl-general-route-role-guard
description: Add role-guarded routing for business pages in AskLeave and unify unauthorized access handling
---

# Routing and Role Authorization Guard Skill

## Rules
- Maintain routes centrally in src/router/AppRouter.tsx.
- Implement role guards uniformly through RoleRoute.
- Redirect unauthenticated or unauthorized users uniformly.
- Public pages should not be blocked by guards.

## Workflow
1. Add the route and confirm the page path.
2. Define the allowed role list.
3. Wrap restricted pages with RoleRoute.
4. Verify the three states: loading, authorized, and unauthorized.
5. Preserve 404 and compatibility redirect paths.

## Reference Cases
- src/router/AppRouter.tsx: role isolation for employee/leave, manager/approvals, and admin/balances.

## Validation Checklist
- [ ] Do all restricted pages use guards?
- [ ] Does unauthorized access redirect consistently?
- [ ] Is the loading state visible?
- [ ] Are public pages unaffected?
- [ ] Are routes consistent with navigation?
