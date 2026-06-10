---
name: asl-general-delivery-consistency-validation
description: 在 AskLeave 功能交付前执行类型、流程、权限与 UI 一致性验证，降低回归风险
---

# 交付前一致性验证 Skill

## 规则
- 每次改动必须执行类型检查和构建验证。
- 至少一轮核心业务路径手工回归。
- 覆盖数据流、权限、UI、异常处理。
- 优先修复复用层问题，避免页面级重复补丁。

## 工作流
1. 执行静态验证（TypeScript/ESLint/Build）。
2. 按角色回归主流程（employee/manager/admin）。
3. 检查 Query 缓存更新后页面一致性。
4. 检查 Rust-Red UI 规范一致性。
5. 记录风险与待补测试点。

## 参考用例
- 命令：npm run build。
- 流程：员工提交请假 -> 经理审批 -> 员工列表与余额联动更新。

## 验证清单
- [ ] 构建是否通过且无新增类型错误。
- [ ] 三角色核心路径是否通过。
- [ ] 缓存刷新后数据是否一致。
- [ ] 错误路径是否有明确反馈。
- [ ] UI 规范检查是否通过。
