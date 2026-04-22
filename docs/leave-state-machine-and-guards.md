# 请假状态机与守卫规则（V1）

## 1. TypeScript 类型（核心）
- `LeaveType`: `Annual | Sick | Personal | Compensatory`
- `LeaveStatus`: `Draft | Pending | Approved | Rejected | Cancelled`
- `LeaveAction`: `submit | approve | reject | cancel | reopen`
- `AppRole`: `employee | manager | admin`

对应源码：
- `src/domain/leave/types.ts`
- `src/domain/leave/stateMachine.ts`

## 2. 状态转移表

| 当前状态 | 动作 | 目标状态 | 执行角色 |
|---|---|---|---|
| Draft | submit | Pending | employee |
| Pending | approve | Approved | manager |
| Pending | reject | Rejected | manager |
| Pending | cancel | Cancelled | employee |
| Rejected | reopen | Draft | employee |

## 3. 守卫规则
- `canTransitionLeave(currentStatus, action, role)`：检查状态机动作是否被当前角色允许。
- `getNextLeaveStatus(currentStatus, action)`：返回目标状态，不存在则返回 `null`。
- `canEditLeave(request, role, operatorId)`：仅员工可编辑本人 `Draft/Rejected`。
- `canDeleteLeave(request, role, operatorId)`：仅员工可删除本人 `Draft`。

## 4. 边界要求
- 审批意见：经理审批通过/打回时必须填写，且 5-300 字符。
- 年假额度：提交时前后端双校验，超额拦截。
- RBAC：员工不可调用审批接口；经理和员工不可调用额度调整接口。
