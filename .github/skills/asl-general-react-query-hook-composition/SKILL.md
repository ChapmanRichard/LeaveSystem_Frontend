---
name: asl-general-react-query-hook-composition
description: 在 AskLeave 项目中用 useQuery/useMutation 组装业务 Hook，并统一 Query Key 常量、失效范围与缓存策略
---

# React Query 业务 Hook 组装 Skill

## 规则
- Hook 放在 src/hooks，命名 useXxx。
- Query Key 必须集中放在 src/hooks/queryKeys.ts 或同级共享模块，禁止在 Hook/Page 中散写字面量。
- Query Key 用常量导出并复用，跨域缓存联动优先引用共享的分组常量。
- useQuery 负责读，useMutation 负责写。
- 写操作成功后必须失效相关 Query Key，默认按业务域分组失效，避免无范围全量刷新。
- 对外返回结构化结果对象（如 xxxQuery、xxxMutation）。

## 工作流
1. 定义 Query Key 常量并导出。
2. 定义 Query Key 常量并导出，优先集中到共享 registry。
3. 接入 API 函数完成查询。
4. 为新增/更新/删除/状态流转创建 mutation。
5. 在 onSuccess 中使用分组常量或 invalidateQueryKeys 执行失效。
6. 输出稳定的 Hook 返回接口类型。

## 参考用例
- src/hooks/useEmployeeLeave.ts：同域 CRUD + submit/cancel/reopen。
- src/hooks/useManagerApproval.ts：审批后失效审批、看板、余额、日志缓存。

## 验证清单
- [ ] Query Key 是否集中声明。
- [ ] 数据变更后是否按业务域精确失效，避免无范围全量刷新。
- [ ] 是否存在 queryKey / invalidateQueries / setQueryData 的字面量散写。
- [ ] 页面是否仅消费 Hook。
- [ ] Hook 返回值命名是否统一。
- [ ] mutation 入参/出参是否完整类型化。
