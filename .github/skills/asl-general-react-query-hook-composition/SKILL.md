---
name: asl-general-react-query-hook-composition
description: Compose business Hooks with useQuery/useMutation in the AskLeave project, and unify Query Key constants, invalidation scope, and cache strategy
---

# React Query Business Hook Composition Skill

## Rules
- Place Hooks under src/hooks and name them useXxx.
- Query Keys must be centralized in src/hooks/queryKeys.ts or a peer shared module. Do not scatter literals in Hooks or Pages.
- Export and reuse Query Keys as constants. For cross-domain cache linkage, preferably reference shared group constants.
- useQuery is responsible for reads, and useMutation is responsible for writes.
- After a successful write operation, related Query Keys must be invalidated. By default, invalidate by business-domain group to avoid unscoped full refreshes.
- Return structured result objects externally, such as xxxQuery and xxxMutation.

## Workflow
1. Define Query Key constants and export them.
2. Define Query Key constants and export them, preferably centralized into a shared registry.
3. Connect API functions to complete queries.
4. Create mutations for create/update/delete/state-transition operations.
5. In onSuccess, use group constants or invalidateQueryKeys to perform invalidation.
6. Output stable Hook return interface types.

## Reference Cases
- src/hooks/useEmployeeLeave.ts: same-domain CRUD + submit/cancel/reopen.
- src/hooks/useManagerApproval.ts: after approval, invalidate approval, dashboard, balance, and log caches.

## Validation Checklist
- [ ] Are Query Keys centrally declared?
- [ ] After data changes, are Query Keys precisely invalidated by business domain to avoid unscoped full refreshes?
- [ ] Are there any scattered literals for queryKey / invalidateQueries / setQueryData?
- [ ] Does the page only consume Hooks?
- [ ] Are Hook return values named consistently?
- [ ] Are mutation inputs/outputs fully typed?
