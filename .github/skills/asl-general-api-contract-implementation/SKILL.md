---
name: asl-general-api-contract-implementation
description: 在 AskLeave 项目中按统一契约实现 src/api 接口函数，确保类型、路径、调用方式一致
---

# API 接口契约实现 Skill

## 规则
- API 文件放在 src/api，按业务域拆分。
- 仅通过 httpClient 发请求，不在页面或 Hook 中直接使用 axios。
- 每个 API 函数只做请求封装，返回 response.data 或 void。
- 请求与响应类型统一使用 src/api/types.ts。
- 动作型接口使用清晰后缀路径（如 /submit、/cancel、/decision）。
- API 错误展示必须通过 src/api/apiError.ts 的统一 helper，禁止在页面或 Hook 中重复编写错误文案转换、状态码识别或 fallback 分支。

## 工作流
1. 在 src/api/types.ts 定义或补齐 DTO/Payload 类型。
2. 在对应业务 API 文件新增导出函数。
3. 用 httpClient.get/post/put/delete 并写明泛型。
4. 需要时在 src/api/apiError.ts 补齐统一错误解析 helper。
5. 在 Hook 中消费 API，页面不写请求细节。
6. 若有 mock，确认 mock 路径与正式路径保持一致。

## 参考用例
- src/api/leaveRequestApi.ts 中的 getLeaveRequests/createLeaveRequest/postManagerDecision。
- src/api/httpClient.ts 中统一注入 token 与 X-Mock-User-Id。

## 验证清单
- [ ] 是否全部通过 httpClient 调用。
- [ ] API 返回值类型是否明确。
- [ ] 是否不存在页面层直接 axios 请求。
- [ ] URL 命名是否与业务动作一致。
- [ ] 异常是否可统一映射为 ApiError。
- [ ] 页面层是否复用统一错误 helper，而非自行转换 message/status。
