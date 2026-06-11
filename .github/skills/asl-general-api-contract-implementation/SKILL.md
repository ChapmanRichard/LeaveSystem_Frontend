---
name: asl-general-api-contract-implementation
description: Implement src/api interface functions in the AskLeave project according to the unified contract, ensuring consistency in types, paths, and invocation style
---

# API Interface Contract Implementation Skill

## Rules
- API files are placed under src/api and split by business domain.
- Send requests only through httpClient; do not use axios directly in pages or Hooks.
- Each API function only wraps the request and returns response.data or void.
- Request and response types must consistently use src/api/types.ts.
- Action-oriented APIs use clear suffix paths, such as /submit, /cancel, and /decision.
- API error display must go through the unified helper in src/api/apiError.ts. Do not repeatedly implement error-message conversion, status-code recognition, or fallback branches in pages or Hooks.

## Workflow
1. Define or complete DTO/Payload types in src/api/types.ts.
2. Add and export functions in the corresponding business API file.
3. Use httpClient.get/post/put/delete and specify accurate generics.
4. When needed, complete the unified error parsing helper in src/api/apiError.ts.
5. Consume APIs from Hooks; pages must not contain request details.
6. If mocks exist, confirm that mock paths stay consistent with production paths.

## Reference Cases
- getLeaveRequests/createLeaveRequest/postManagerDecision in src/api/leaveRequestApi.ts.
- Unified token and X-Mock-User-Id injection in src/api/httpClient.ts.

## Validation Checklist
- [ ] Are all calls made through httpClient?
- [ ] Are API return types explicit?
- [ ] Is there no direct axios request in the page layer?
- [ ] Is URL naming consistent with business actions?
- [ ] Can exceptions be uniformly mapped to ApiError?
- [ ] Does the page layer reuse the unified error helper instead of converting message/status by itself?
