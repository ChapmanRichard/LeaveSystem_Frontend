---
name: asl-general-delivery-consistency-validation
description: Run type, flow, permission, and UI consistency validation before AskLeave feature delivery to reduce regression risk
---

# Pre-Delivery Consistency Validation Skill

## Rules
- Every change must run type checking and build validation.
- Perform at least one manual regression pass for the core business path.
- Cover data flow, permissions, UI, and exception handling.
- Prioritize fixing issues in reusable layers to avoid repeated page-level patches.

## Workflow
1. Run static validation (TypeScript/ESLint/Build).
2. Regress the main flows by role (employee/manager/admin).
3. Check page consistency after Query cache updates.
4. Check consistency with the Rust-Red UI standards.
5. Record risks and test points that still need to be added.

## Reference Cases
- Command: npm run build.
- Flow: employee submits a leave request -> manager approves -> employee list and balance update together.

## Validation Checklist
- [ ] Does the build pass without new type errors?
- [ ] Do the core paths for all three roles pass?
- [ ] Is data consistent after cache refresh?
- [ ] Do error paths provide clear feedback?
- [ ] Does the UI standards check pass?
