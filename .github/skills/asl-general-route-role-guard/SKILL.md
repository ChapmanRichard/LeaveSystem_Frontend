---
name: asl-general-route-role-guard
description: 在 AskLeave 中为业务页面接入角色守卫路由，统一未授权访问处理
---

# 路由与角色鉴权守卫 Skill

## 规则
- 路由集中维护在 src/router/AppRouter.tsx。
- 角色守卫统一通过 RoleRoute。
- 未登录或越权统一重定向。
- 公共页面不应被守卫阻断。

## 工作流
1. 新增路由并确认页面路径。
2. 定义 allow 角色列表。
3. 用 RoleRoute 包裹受限页面。
4. 验证 loading/授权/越权三种状态。
5. 保留 404 与兼容重定向路径。

## 参考用例
- src/router/AppRouter.tsx：employee/leave、manager/approvals、admin/balances 的角色隔离。

## 验证清单
- [ ] 受限页面是否都使用守卫。
- [ ] 越权是否稳定重定向。
- [ ] loading 状态是否可见。
- [ ] 公共页是否不受影响。
- [ ] 路由与导航是否一致。
