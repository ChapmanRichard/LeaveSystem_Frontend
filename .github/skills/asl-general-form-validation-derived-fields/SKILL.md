---
name: asl-general-form-validation-derived-fields
description: 在 AskLeave 表单中实现规则校验与派生字段联动，确保提交数据准确可控
---

# 表单校验与派生字段联动 Skill

## 规则
- 表单模型先定义 TypeScript 接口。
- 必填与业务约束双重守护（表单规则 + 按钮禁用）。
- 派生字段自动计算回写，避免手输误差。
- 超额度等业务异常需显式提示。

## 工作流
1. 定义表单类型和默认值。
2. 用 Form.useWatch 监听关键字段。
3. 在日期或模式变化时触发派生计算。
4. 将派生值回写到受控字段。
5. 根据校验结果控制提交按钮状态。

## 参考用例
- src/pages/EmployeeLeavePage.tsx：calculateWorkdayDuration、dateRange + durationMode 联动、annualInsufficient 提示。

## 验证清单
- [ ] 表单字段类型是否完整。
- [ ] 是否避免 NaN 或空值提交。
- [ ] 是否阻止非法业务提交。
- [ ] 错误提示是否清晰。
- [ ] 新建与编辑规则是否一致。
