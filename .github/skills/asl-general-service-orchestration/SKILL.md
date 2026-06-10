---
name: asl-general-service-orchestration
description: 在 AskLeave 项目中将复杂业务动作下沉到 src/services，统一业务摘要与调用编排
---

# 服务层业务编排与消息封装 Skill

## 规则
- 复杂业务调用组合放在 src/services。
- Service 只负责业务语义、结果摘要，不承载 UI 状态。
- Service 输入输出必须强类型。
- 页面只消费 service 结果并做展示反馈。

## 工作流
1. 识别页面中的重复业务调用组合。
2. 在 src/services 新增函数并串联 API。
3. 返回 message + result 结构。
4. 页面替换原始调用为 service 调用。
5. 验证同服务可在多页面复用。

## 参考用例
- src/services/approvalService.ts：executeBulkAction、submitRejectReason。

## 验证清单
- [ ] 页面重复业务逻辑是否已下沉。
- [ ] 服务结果是否包含可展示摘要。
- [ ] service 是否不依赖 UI 组件。
- [ ] 是否具备跨页面复用能力。
- [ ] 文案是否准确表达业务动作。
