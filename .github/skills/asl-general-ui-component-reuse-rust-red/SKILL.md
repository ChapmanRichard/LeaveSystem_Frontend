---
name: asl-general-ui-component-reuse-rust-red
description: 在 AskLeave 中优先复用 src/components/ui 封装组件并遵循 Rust-Red 工业视觉规范
---

# UI 封装组件优先复用 Skill（Rust-Red）

## 规则
- 优先使用 src/components/ui 导出的封装组件。
- 表单组件优先 AppFormField/AppInput/AppSelect/AppDateRangePicker/AppInputNumber/AppTextArea。
- 视觉遵循 Rust-Red 规范：rounded-sm/rounded-md、stone 背景边框、关键动作铁锈红。
- 交互动效统一 duration-200。

## 工作流
1. 先从 src/components/ui/index.ts 选择可复用组件。
2. 页面先组合现有组件，必要时再补新封装。
3. 样式按 design token，不在页面写临时颜色系统。
4. 统一空态、结果态、确认类交互。
5. 进行 UI 一致性巡检（色调/边框/圆角/可读性）。

## 参考用例
- src/pages/EmployeeLeavePage.tsx：AppCard、AppMetricCard、AppTable、AppFormField 系列。
- docs/rust-red-ui-standards.md：视觉规范。

## 验证清单
- [ ] 是否优先复用了封装组件。
- [ ] 色调/边框/圆角是否符合 Rust-Red。
- [ ] hover/focus/active/disabled 是否一致。
- [ ] 信息可读性是否达标。
- [ ] 构建后样式是否无异常回退。
