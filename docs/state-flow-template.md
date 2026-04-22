# Frontend State Flow Template (Zustand + React Query)

## 1. 目标
用于快速构建“页面渲染层 + 自定义状态 Hook”分离模式。

## 2. 文件模板
- `src/hooks/useXxxPageState.ts`
- `src/pages/XxxPage.tsx`

## 3. Hook 模板
```ts
interface UseXxxPageStateResult {
  // state
  // derived state
  // actions
}

export const useXxxPageState = (): UseXxxPageStateResult => {
  // local ui state (useState)
  // server state (React Query hooks)
  // derived selectors (useMemo)
  // event actions

  return {
    // expose only what page needs
  };
};
```

## 4. 页面模板
```tsx
export const XxxPage = (): JSX.Element => {
  const {
    // state and actions from hook
  } = useXxxPageState();

  // render only, no scattered business state transitions
  return <div>...</div>;
};
```

## 5. 约束
- 页面中避免直接编排复杂状态迁移。
- 服务端数据统一使用 React Query，不在页面中手写请求。
- 跨页面 UI 状态使用 Zustand store。
- 页面只消费 Hook 暴露出的最小状态面。

## 6. 验收清单
- [ ] 状态是否完成分层（局部 / 全局 / 服务端）
- [ ] 是否存在 Query 数据双写到本地 store 的问题
- [ ] 是否覆盖 loading/error/empty/success 状态
- [ ] `npm run build` 是否通过