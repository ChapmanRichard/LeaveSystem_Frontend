---
name: asl-general-service-orchestration
description: Move complex business actions into src/services in the AskLeave project, unifying business summaries and call orchestration
---

# Service-Layer Business Orchestration and Message Encapsulation Skill

## Rules
- Place complex business call combinations in src/services.
- Services are responsible only for business semantics and result summaries; they do not carry UI state.
- Service input and output must be strongly typed.
- Pages only consume service results and provide display feedback.

## Workflow
1. Identify repeated business call combinations in pages.
2. Add functions under src/services and chain APIs inside them.
3. Return a message + result structure.
4. Replace raw calls in pages with service calls.
5. Verify that the same service can be reused across multiple pages.

## Reference Cases
- src/services/approvalService.ts: executeBulkAction and submitRejectReason.

## Validation Checklist
- [ ] Has repeated business logic in pages been moved down?
- [ ] Does the service result include a displayable summary?
- [ ] Does the service avoid dependencies on UI components?
- [ ] Can it be reused across pages?
- [ ] Does the copy accurately express the business action?
