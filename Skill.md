# AskLeave 前端复用技能库（映射工作区最新 Skills）

> 说明：最新可用 Skill 以工作区根目录 `skills/` 为准。本文档同步维护“前端场景 -> 外部 skills 目录”映射，不再以 `.github/skills` 作为主索引。

## Skill 1: API 接口契约实现 Skill

- 对应最新 Skill：`skills/asl-general-api-contract-implementation/`

### 规则
- API 文件统一放在 `src/api`，按业务域拆分（如 `leaveRequestApi.ts`、`approvalApi.ts`）。
- 仅通过 `httpClient` 发起请求，不在业务代码直接使用 axios。
- 每个接口函数只做一件事：请求并返回 `response.data`（或 `void`）。
- 请求/响应类型必须使用 `src/api/types.ts` 中定义的 DTO 或 Payload。
- URL 语义清晰，动作型接口使用子路径（如 `/submit`、`/cancel`、`/decision`）。

### 工作流
1. 在 `src/api/types.ts` 新增业务 DTO、Payload、枚举。
2. 在对应业务 API 文件中新增函数并导出。
3. 使用 `httpClient.get/post/put/delete`，设置准确泛型。
4. 在页面或 Hook 侧仅消费导出的 typed API 函数，不写请求细节。
5. 若涉及联调，优先保证 mock 与正式路径一致。

### 参考用例
- 参考 `src/api/leaveRequestApi.ts`：
  - `getLeaveRequests`
  - `createLeaveRequest`
  - `postManagerDecision`
- 参考 `src/api/httpClient.ts`：统一注入 token 和 `X-Mock-User-Id`。

### 验证清单
- [ ] 新增 API 函数是否都返回明确类型。
- [ ] 是否不存在页面中直接调用 axios 的情况。
- [ ] URL 与业务动作命名是否可读。
- [ ] 所有请求是否走 `httpClient`。
- [ ] 错误对象是否可由统一 `ApiError` 处理。

---

## Skill 2: React Query 业务 Hook 组装 Skill

- 对应最新 Skill：`skills/asl-general-react-query-hook-composition/`

### 规则
- Hook 放在 `src/hooks`，命名 `useXxx`。
- Query Key 使用常量导出，保证跨模块可复用。
- `useQuery` 负责读，`useMutation` 负责写。
- 写操作成功后必须精准失效相关 Query Key。
- Hook 对外返回结构化结果对象（`xxxQuery`、`xxxMutation`）。

### 工作流
1. 定义 Query Key 常量（`as const`）。
2. 接入 API 函数实现查询。
3. 为新增/更新/删除/状态流转建立 mutation。
4. 在 `onSuccess` 中统一执行缓存失效策略。
5. 导出返回接口类型，保障页面消费稳定。

### 参考用例
- `src/hooks/useEmployeeLeave.ts`：同一域内 CRUD + submit/cancel/reopen。
- `src/hooks/useManagerApproval.ts`：审批后联动失效多个看板/余额/日志缓存。

### 验证清单
- [ ] Query Key 是否集中声明并导出。
- [ ] 变更后缓存是否完整失效，无陈旧数据。
- [ ] 页面是否只使用 Hook，不直接拼装 mutation。
- [ ] Hook 返回值命名是否统一清晰。
- [ ] TypeScript 下 mutation 入参/出参类型是否完整。

---

## Skill 3: 服务层业务编排与消息封装 Skill

- 对应最新 Skill：`skills/asl-general-service-orchestration/`

### 规则
- 复杂业务动作放在 `src/services`，不直接堆在页面组件。
- Service 负责业务语义和结果摘要文案，不负责 UI 状态。
- Service 输入输出都要强类型化。
- 页面层只消费 service 结果并触发 toast/弹窗展示。

### 工作流
1. 抽取页面里可复用的业务调用组合。
2. 在 `src/services` 新增服务函数，内部串联 API。
3. 返回 `message + result` 结构，便于页面统一反馈。
4. 页面将原始调用替换为 service 调用。
5. 验证同业务在多个页面可复用。

### 参考用例
- `src/services/approvalService.ts`：
  - `executeBulkAction`
  - `submitRejectReason`

### 验证清单
- [ ] 页面中是否移除了重复业务拼接逻辑。
- [ ] 服务返回是否包含可直接展示的业务摘要。
- [ ] 是否没有把 UI 组件引用带入 service。
- [ ] 同一服务是否可被多个页面复用。
- [ ] 文案是否与动作语义一致（同意/拒绝/回退）。

---

## Skill 4: 页面编排与交互状态机 Skill

- 对应最新 Skill：`skills/asl-general-page-orchestration-state-machine/`

### 规则
- 页面组件只负责编排：数据读取、事件绑定、布局组合。
- 表单、弹窗、行操作、统计卡、日历筛选保持单向数据流。
- 复杂计算使用纯函数或 `useMemo`，避免渲染期副作用。
- 错误提示统一通过提取函数（如 `extractErrorMessage`）处理。

### 工作流
1. 定义页面 UI 状态（如 `open`、`editing`、`selectedDate`）。
2. 调用业务 Hook 获取 query/mutation。
3. 抽离计算函数（如工时计算、过滤逻辑）。
4. 绑定表单字段联动与操作按钮状态。
5. 所有异步动作接入 toast 成功/失败反馈。

### 参考用例
- `src/pages/EmployeeLeavePage.tsx`：
  - 新建/编辑弹窗
  - 工时自动计算
  - 日历日期筛选历史记录
  - 多状态按钮（Edit/Delete/Submit/Cancel/Reopen）

### 验证清单
- [ ] 页面是否只做编排，不直接写请求实现。
- [ ] 关键状态切换是否可预测（打开/关闭/重置）。
- [ ] 计算逻辑是否可单独测试。
- [ ] 异常提示是否统一且可读。
- [ ] 操作按钮禁用条件是否符合业务规则。

---

## Skill 5: 路由与角色鉴权守卫 Skill

- 对应最新 Skill：`skills/asl-general-route-role-guard/`

### 规则
- 路由集中在 `src/router/AppRouter.tsx`。
- 角色守卫统一通过 `RoleRoute` 组件实现。
- 未登录或越权统一重定向至首页。
- 仅守卫业务页面，不影响公共页面。

### 工作流
1. 在路由文件新增页面 route。
2. 定义允许角色列表（`allow`）。
3. 用 `RoleRoute` 包裹受限页面元素。
4. 验证 loading、授权、越权三种状态。
5. 添加兜底 404 与兼容重定向（如 `/home -> /`）。

### 参考用例
- `src/router/AppRouter.tsx`：
  - `employee/leave` 仅 employee
  - `manager/approvals` 仅 manager
  - `admin/balances` 仅 admin

### 验证清单
- [ ] 是否所有受限页面都被守卫。
- [ ] 越权访问是否稳定重定向。
- [ ] loading 状态是否有可见反馈。
- [ ] 公共页面是否不受守卫影响。
- [ ] 路由路径是否与侧边导航一致。

---

## Skill 6: UI 封装组件优先复用 Skill（Rust-Red）

- 对应最新 Skill：`skills/asl-general-ui-component-reuse-rust-red/`

### 规则
- 页面中优先使用 `src/components/ui` 导出的封装组件。
- 表单控件必须优先使用 `AppFormField/AppInput/AppSelect/AppDateRangePicker/AppInputNumber/AppTextArea`。
- 视觉语言遵循 Rust-Red 工业规范：`rounded-sm/rounded-md`、`stone` 系背景边框、关键动作铁锈红。
- 交互动效统一 `duration-200`，避免不一致动效。

### 工作流
1. 从 `src/components/ui/index.ts` 挑选已有组件。
2. 页面先组合现有组件，必要时再补充新封装。
3. 样式遵循 design token，不在页面散落临时颜色。
4. 统一空态、结果态、确认弹窗交互组件。
5. 做一次 UI 一致性巡检（色调/边框/圆角/可读性）。

### 参考用例
- `src/pages/EmployeeLeavePage.tsx`：AppCard + AppMetricCard + AppTable + AppFormField 系列。
- `src/components/ui/index.ts`：统一导出与复用入口。
- `docs/rust-red-ui-standards.md`：品牌规范基线。

### 验证清单
- [ ] 是否绕过了封装组件直接使用原始控件。
- [ ] 色彩、边框、圆角是否符合 Rust-Red 规范。
- [ ] 交互态（hover/focus/active/disabled）是否统一。
- [ ] 页面是否保持企业级高对比可读性。
- [ ] 构建后样式是否无回退。

---

## Skill 7: 表单校验与派生字段联动 Skill

- 对应最新 Skill：`skills/asl-general-form-validation-derived-fields/`

### 规则
- 表单模型先定义 TypeScript 接口（如 `LeaveFormValues`）。
- 必填、范围、业务约束放在 `Form` 规则和按钮禁用条件中双重守护。
- 派生字段（如请假时长）使用联动计算自动写入，避免手工输入偏差。
- 业务阈值异常通过显式 Alert 呈现。

### 工作流
1. 定义表单值类型与默认值。
2. 绑定 `Form.useWatch` 监听关键字段。
3. 在日期/模式变更时触发派生计算函数。
4. 将派生值回写到受控字段（如 `durationDays`）。
5. 根据校验结果控制 Save/Submit 可用状态。

### 参考用例
- `src/pages/EmployeeLeavePage.tsx`：
  - `calculateWorkdayDuration`
  - `durationMode + dateRange` 联动
  - 年假额度不足禁用保存并显示告警

### 验证清单
- [ ] 表单类型定义是否完整。
- [ ] 派生字段是否不会出现 NaN/空值提交。
- [ ] 必填与业务规则是否都可阻止非法提交。
- [ ] 校验提示是否清晰。
- [ ] 编辑态与新建态是否共享同一套规则。

---

## Skill 8: 交付前一致性验证 Skill

- 对应最新 Skill：`skills/asl-general-delivery-consistency-validation/`

### 规则
- 每次功能改动后必须执行类型检查与构建验证。
- 至少进行一轮关键业务路径手工回归。
- 验证内容覆盖：数据流、权限、UI 规范、异常处理。
- 发现问题优先修复架构层复用点，避免页面局部打补丁。

### 工作流
1. 执行静态验证（TypeScript/ESLint/Build）。
2. 按角色回归核心流程（employee/manager/admin）。
3. 检查 Query 缓存更新与页面刷新一致性。
4. 检查 Rust-Red UI 一致性。
5. 记录风险与待补测试点，形成交付备注。

### 参考用例
- 典型命令：`npm run build`
- 典型流程：员工提交请假 -> 经理审批 -> 员工列表与余额联动更新

### 验证清单
- [ ] 构建通过且无新增类型错误。
- [ ] 三角色主流程可走通。
- [ ] 缓存失效后页面数据一致。
- [ ] 错误路径有明确反馈（toast/alert）。
- [ ] UI 规范检查通过（色调、圆角、边框、可读性）。

---

## 使用建议（落地方式）
- 将本文件作为项目级技能手册，新增页面时先匹配最接近的 Skill 再编码。
- PR 描述建议引用“Skill 编号 + 验证清单结果”，提高评审效率。
- 如需自动调用，请优先引用工作区根目录 `skills/` 下对应目录，而不是 `.github/skills` 中的旧副本。
