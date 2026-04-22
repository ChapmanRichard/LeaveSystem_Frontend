# 请假系统 V1 交付清单

## 1. 需求口径
- 已按 V1 口径落地：角色权限、状态机、审批意见长度、年假双端校验。
- 文档参考：
  - `docs/leave-request-management-requirements.md`
  - `docs/leave-state-machine-and-guards.md`

## 2. Mock 账号与 RBAC
- 预设 5 个账号：3 员工、1 经理、1 管理员。
- 请求头 `X-Mock-User-Id` 驱动当前角色。
- 后端 Mock API 已对关键接口执行角色拦截（403）。

## 3. 三视角页面
- 员工视角：`/employee/leave`
  - 新建/编辑/删除草稿
  - 提交审批、撤回、打回后重新编辑
  - 年假额度实时提示与提交拦截
- 经理视角：`/manager/approvals`
  - 审批通过/打回
  - 按状态/员工/日期筛选
  - 审批日志查看
- 管理员视角：`/admin/balances`
  - 额度调整
  - 部门汇总看板
  - 调整记录列表

## 4. 状态机与守卫
- 已实现状态迁移：Draft -> Pending -> Approved/Rejected，Pending -> Cancelled，Rejected -> Draft。
- 已实现守卫：可编辑/可删除/可审批权限与状态校验。

## 5. 验证结果
- 构建验证：`npm run build` 通过。
- 已知项：打包体积告警（chunk > 500k），不影响功能验证。

## 6. 后续建议
- 增加 Vitest 单测：状态机、RBAC、额度校验边界。
- 增加分页与服务端筛选参数，替换当前前端过滤。
- 增加操作审计导出（CSV/Excel）。
