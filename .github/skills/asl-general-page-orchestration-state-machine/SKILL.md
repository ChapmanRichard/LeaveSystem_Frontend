---
name: asl-general-page-orchestration-state-machine
description: 在 AskLeave 页面层实现可维护的交互编排与统一页面状态容器，保持单向数据流和可预测行为
---

# 页面编排与交互状态机 Skill

## 规则
- 页面层只做编排，不写请求实现。
- 表单、弹窗、行操作、筛选遵循单向数据流。
- 复杂计算使用纯函数或 useMemo。
- 异常文案通过统一错误提取函数处理。
- 页面状态必须优先通过 AppPageStateShell 或同等统一容器编排，覆盖 loading、empty、error、success、unauthorized。

## 工作流
1. 定义页面 UI 状态（如 open、editing、selectedDate）。
2. 在渲染前先确定页面状态（loading / empty / error / success / unauthorized / ready），优先接入 AppPageStateShell。
3. 调用业务 Hook 获取 query/mutation。
4. 抽离计算函数与过滤逻辑。
5. 绑定字段联动与按钮禁用条件。
6. 异步动作统一接入成功/失败反馈。

## 参考用例
- src/pages/EmployeeLeavePage.tsx：新建/编辑弹窗、工时计算、日历筛选、多状态行操作。

## 验证清单
- [ ] 页面是否只保留编排职责。
- [ ] 页面状态是否通过统一页面状态容器集中处理。
- [ ] 状态切换是否可预测。
- [ ] 计算逻辑是否可独立复用/测试。
- [ ] 异常提示是否统一。
- [ ] 按钮禁用规则是否符合业务。
