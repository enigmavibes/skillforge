---
name: react
description: Build and review React apps with sound component boundaries, minimal well-placed state, disciplined effects, server-first data fetching and measured performance work. Use when writing React or Next.js components, refactoring state, debugging re-renders or effects, choosing data fetching, or reviewing a React PR.
license: MIT
metadata:
  title: React Engineering
  topic: react
  tags: react, nextjs, hooks, state-management, server-components, frontend, testing
  version: 1.0.0
  author: enigmavibes
---

# React Engineering

Write React (19+) code that is boring in the best way: components with one job, state stored once in the lowest common owner, effects used only to sync with the outside world, data loaded on the server or through a cache library, and performance fixes justified by a profile. Every suggestion should reduce bugs, re-renders or code the next developer has to understand.

## When to use

- Writing new components, hooks or pages in React, Next.js (App Router), Remix/React Router, Vite SPAs or React Native.
- Refactoring tangled state, prop drilling, or a component that has grown past ~200 lines.
- Debugging stale values, infinite loops, flicker, double fetches or "why does this re-render?".
- Choosing where data is fetched (Server Component, loader, TanStack Query, SWR) and how mutations update the UI.
- Reviewing a React pull request.

## When not to use

- Pure styling and layout questions → use `css-layout`.
- Accessibility audits of the rendered UI → use `web-accessibility`.
- Load-time metrics and bundle strategy across the whole site → use `web-performance`.
- Visual direction of the interface → use `frontend-design`.

## Workflow

1. **Read the context first.** React version, framework (Next.js App Router vs SPA), TypeScript, state/data libraries already in use, test setup. Match the existing conventions instead of introducing a second way.
2. **Sketch the component tree and data.** For each piece of data decide: is it server data (cache it), URL state (search params), form state, or true UI state? Most "state" turns out to be server data or derivable.
3. **Place state at the lowest common owner.** Lift only as far as needed; reach for context only for slow-changing, widely read values (theme, user, locale).
4. **Derive, don't sync.** Anything computable from props/state is computed during render, not copied into state by an effect.
5. **Fetch on the server or through a cache.** Server Components/loaders first; on the client use TanStack Query/SWR, never a raw `useEffect` + `fetch` for app data.
6. **Write it, then test behavior.** React Testing Library + user-event against roles and visible text; MSW for network.
7. **Measure before optimizing.** React DevTools Profiler, "Highlight updates", then fix the actual hot path.

## Best practices

### Components

- **One responsibility per component.** If you need "and" to describe it, split it. Containers that fetch and presentational parts that render remain a useful mental split even with hooks.
- **Prefer composition over configuration.** Pass `children` or slot props instead of growing 15 boolean props (`isCompact`, `hasIcon`, `showFooter`…).
- **Keys must be stable identities**, never array indexes for lists that reorder, insert or delete; a changing `key` is also the clean way to reset a subtree's state.
- **Keep components pure.** Same props → same JSX; no mutation of props, no side effects during render. Strict Mode double-invokes render to surface violations — do not disable it.
- **Type props explicitly** (TypeScript) and use discriminated unions for variants (`{ status: 'loading' } | { status: 'error'; error: Error } | { status: 'ok'; data: T }`) so impossible states are unrepresentable.

### State

- **Minimal state.** Store the source of truth only; `fullName`, `filteredItems`, `isValid`, `total` are derived in render. Use `useMemo` only if the derivation is measurably expensive (>1 ms).
- **Put shareable UI state in the URL** (filters, tabs, pagination, selected item) so refresh, back button and links work.
- **Group related values with `useReducer`** when several fields change together or the next state depends on an event type.
- **Avoid contradictory booleans.** Replace `isLoading` + `isError` + `isSuccess` with one `status` field.
- **Global stores (Zustand, Redux Toolkit, Jotai) for client state only** — never mirror server data in them; the query cache is the store for server data.

### Effects

- **An effect is for synchronizing with an external system** (DOM API, subscription, socket, non-React widget). If no external system is involved, you probably do not need one.
- **Do not chain effects that set state from state.** Compute in render or handle it in the event handler that caused the change.
- **Every effect that subscribes must clean up** (return an unsubscribe / `AbortController.abort()`).
- **Never lie about dependencies.** Fix the code (move the function inside, use `useEffectEvent` for non-reactive logic once available, or functional updates) instead of silencing `react-hooks/exhaustive-deps`.
- **User actions belong in event handlers**, not in effects reacting to a flag set by the handler.

### Data fetching and mutations

- **Server Components fetch on the server** with `async` components; pass serializable props to small `"use client"` islands. Keep `"use client"` at the leaves.
- **Avoid waterfalls.** Start independent requests in parallel (`Promise.all`), preload in loaders, and use `<Suspense>` boundaries to stream slow parts.
- **Mutations through Server Actions or the query library**, then revalidate/invalidate the affected keys. Use `useOptimistic` or optimistic cache updates for snappy UIs, with rollback on error.
- **Every async UI has four states**: loading (skeleton matching final layout), empty, error (with retry), success.
- **Validate at the boundary** (Zod/Valibot) for form input and API responses.

### Performance

- **React Compiler first.** When enabled it auto-memoizes; stop hand-writing `useMemo`/`useCallback` everywhere. Without it, memoize only what the Profiler shows is hot or what must be referentially stable for a memoized child or a dependency array.
- **Move state down or lift content up.** Keep fast-changing state (input text, hover, scroll) in the small component that needs it; pass expensive subtrees as `children` so they do not re-render.
- **Virtualize long lists** (>200 rows) with TanStack Virtual.
- **Use `useTransition`/`useDeferredValue`** to keep typing responsive while heavy filtering renders.
- **Code-split by route and by heavy widget** (`lazy()` for charts, editors, maps).

### Testing

- **Test what users do.** `getByRole('button', { name: /save/i })`, then `await user.click(...)`, then assert visible outcome. Avoid testing state or implementation details.
- **Mock the network, not the hooks** (MSW). Cover loading, error and empty paths.
- **One Playwright happy-path E2E per critical flow**, not hundreds.

## Checklist

- [ ] Each component has one job; none exceeds ~200 lines without reason.
- [ ] No derived data stored in state; no effect that only sets state from props/state.
- [ ] Server data lives in Server Components or a query cache, not in `useState` + `useEffect`.
- [ ] Every effect with a subscription/request has cleanup; no disabled exhaustive-deps lint.
- [ ] List keys are stable IDs.
- [ ] Loading, empty, error and success states are all rendered.
- [ ] `"use client"` only where interactivity is needed.
- [ ] Memoization justified by the Profiler or the React Compiler is enabled.
- [ ] Tests query by role/text and cover the main interaction and the error path.

## Examples

### Before: derived state synced with an effect, raw fetch

```tsx
function Products({ category }: { category: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`/api/products?c=${category}`).then(r => r.json()).then(setProducts);
  }, [category]); // race condition, no error/loading, no cache

  useEffect(() => {
    setVisible(products.filter(p => p.name.includes(query))); // extra render
  }, [products, query]);

  return <>{/* ... */}</>;
}
```

### After: cached query, derived during render, states handled

```tsx
function Products({ category }: { category: string }) {
  const [query, setQuery] = useState('');
  const { data, status, refetch } = useQuery({
    queryKey: ['products', category],
    queryFn: ({ signal }) => api.products(category, { signal }),
  });

  if (status === 'pending') return <ProductGridSkeleton />;
  if (status === 'error') return <ErrorState onRetry={refetch} />;

  const visible = data.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <SearchInput value={query} onChange={setQuery} />
      {visible.length ? <ProductGrid items={visible} /> : <EmptyState query={query} />}
    </>
  );
}
```

### Resetting state with a key instead of an effect

```tsx
// ❌ useEffect(() => setDraft(''), [userId]);
<CommentBox key={userId} userId={userId} />
```

## Anti-patterns

- ❌ `useEffect(() => setX(f(y)), [y])` → ✅ `const x = f(y)` in render.
- ❌ Fetching in `useEffect` without abort or cache → ✅ Server Component, loader or TanStack Query.
- ❌ One giant context holding everything → ✅ split contexts by update frequency, or a selector-based store.
- ❌ `useCallback` on every handler "for performance" → ✅ profile first or enable React Compiler.
- ❌ `key={index}` on a sortable list → ✅ `key={item.id}`.
- ❌ Copying props into state (`useState(props.value)`) and expecting updates → ✅ make it controlled or reset with `key`.
- ❌ `"use client"` at the top of the layout → ✅ push it down to the interactive leaf.
- ❌ Tests asserting `setState` calls or snapshot of the whole tree → ✅ assert what the user sees.

## Output format

When writing code: give complete, typed components, one file per block with its path, then 3–5 bullets on state placement, data flow and trade-offs. When reviewing: list findings by severity (bugs/races → state design → performance → style), each with the offending snippet and the corrected version.

## References

- react.dev — "You Might Not Need an Effect", "Thinking in React", "Choosing the State Structure"
- Next.js App Router documentation (Server Components, Server Actions, caching)
- TanStack Query documentation
- Testing Library guiding principles
