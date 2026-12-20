---
name: typescript
description: Write and review TypeScript with a strict compiler config, precise types, unknown at trust boundaries, discriminated unions and runtime validation. Use when writing or reviewing TypeScript, configuring tsconfig, fixing type errors, removing any, modelling domain state, or typing API inputs and outputs.
license: MIT
metadata:
  title: TypeScript
  topic: typescript
  tags: typescript, types, tsconfig, generics, zod, type-safety, javascript
  version: 1.0.0
  author: enigmavibes
---

# TypeScript

Make the type system carry real guarantees. Types should describe what the program actually does, invalid states should be unrepresentable, and every value that crosses a trust boundary (network, disk, user input, `JSON.parse`) must be validated at runtime before it earns a static type. Prefer inference inside functions and explicit types at module edges.

## When to use

- Writing new TypeScript (Node, browser, Deno, Bun) or migrating JavaScript to TypeScript.
- Reviewing a PR with `any`, `as` casts, `!` non-null assertions or `@ts-ignore`.
- Designing domain models, API request/response types, state machines or reducers.
- Setting up or tightening `tsconfig.json` for an app or a published library.
- Debugging confusing compiler errors around generics, narrowing or overloads.

## When not to use

- Plain runtime/JavaScript behaviour (event loop, modules, async error handling) → use `javascript`.
- React component architecture → use the web/front-end skills; this skill covers only the typing.
- Validating untrusted input from a security angle (injection, authz) → use `secure-coding`.

## Workflow

1. **Check the compiler settings first.** Open `tsconfig.json`; if `strict` is off, plan to turn it on (incrementally per folder if needed) before fixing individual errors.
2. **Locate the trust boundaries.** HTTP handlers, `fetch` responses, env vars, `localStorage`, message queues, files. Type them as `unknown` and add a schema parse.
3. **Model the domain.** Use discriminated unions for states, branded types for IDs and units, `readonly` for data that should not mutate.
4. **Write functions with explicit parameter and return types at exports;** let inference handle locals.
5. **Eliminate escape hatches.** Replace `any` with `unknown` + narrowing, `as` with type guards or `satisfies`, `!` with a real check.
6. **Verify.** `tsc --noEmit` in CI, `typescript-eslint` with the type-checked preset, and an exhaustive `switch` test for every union.

## Best practices

### Compiler configuration

- **Enable `"strict": true` plus the extra flags.** Add `noUncheckedIndexedAccess` (array/record reads become `T | undefined`), `exactOptionalPropertyTypes`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `useUnknownInCatchVariables` (included in strict).
- **Match module settings to the runtime.** Node ESM: `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`. Bundled apps (Vite, Next): `"moduleResolution": "Bundler"`. Use `"verbatimModuleSyntax": true` so type-only imports are explicit (`import type`).
- **Set `"target": "ES2022"` or later** for modern runtimes; set `"lib"` to match (add `"DOM"` only for browser code).
- **Libraries:** `"declaration": true`, `"declarationMap": true`, `"isolatedDeclarations"` if your build tool supports it, and test the published types with `attw` (Are The Types Wrong).
- **Use `skipLibCheck: true`** in apps for build speed; never use it to hide errors in your own `.d.ts` files.

### Types at boundaries

- **Type external data as `unknown`, then parse.** A schema library (Zod, Valibot, ArkType) gives both the runtime check and the static type: `type User = z.infer<typeof User>`. One source of truth.
- **Never trust `as` on network data.** `(await res.json()) as User` is a lie the compiler cannot catch.
- **Validate env vars once at startup** into a typed, frozen config object; fail fast with a clear message.
- **In `catch`, the error is `unknown`.** Narrow with `err instanceof Error` before reading `.message`.

### Modelling

- **Discriminated unions for state.** `{ status: 'loading' } | { status: 'ok'; data: T } | { status: 'error'; error: string }` instead of three optional fields that can conflict.
- **Exhaustiveness via `never`.** In the `default` branch, `const _exhaustive: never = state;` — adding a variant becomes a compile error everywhere it is unhandled.
- **Branded types for look-alike primitives.** `type UserId = string & { readonly __brand: 'UserId' }` prevents passing an `OrderId` where a `UserId` is expected.
- **Prefer `type` aliases for unions and computed types, `interface` for object shapes that are extended** — and be consistent within a codebase.
- **Use `readonly` arrays and properties** for inputs you do not mutate; `ReadonlyArray<T>` accepts both mutable and readonly callers.
- **`as const` + `satisfies`** for config objects: keeps literal types and still checks the shape: `const routes = { home: '/' } as const satisfies Record<string, string>`.

### Generics and utility types

- **A generic should relate at least two positions** (input to output, or two parameters). A type parameter used once is just `unknown` with extra steps.
- **Constrain generics** (`<T extends { id: string }>`) instead of casting inside the body.
- **Know the built-ins:** `Partial`, `Required`, `Pick`, `Omit`, `Record`, `ReturnType`, `Parameters`, `Awaited`, `NonNullable`, `Extract`, `Exclude`. Use `NoInfer<T>` (TS 5.4+) to stop a parameter from widening inference.
- **Keep conditional/mapped types shallow.** If a type takes more than ~10 seconds to read, write a simpler explicit type and a test with `expectTypeOf` (Vitest) or `tsd`.

### Code hygiene

- **Ban `any` with lint** (`@typescript-eslint/no-explicit-any`, `no-unsafe-*` rules). Allow `// @ts-expect-error <reason>` only; never `@ts-ignore`, which keeps silencing after the bug is fixed.
- **Prefer type guards over casts.** `function isUser(x: unknown): x is User` backed by a real runtime check.
- **Avoid `enum`;** use a union of string literals or an `as const` object. Enums emit runtime code and are not erasable (they break `--erasableSyntaxOnly` / Node type stripping).
- **Return types on exported functions** make API changes visible in review and speed up the compiler.

## Checklist

- [ ] `strict` plus `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` enabled.
- [ ] Module/moduleResolution matches the runtime (NodeNext or Bundler); `verbatimModuleSyntax` on.
- [ ] Every external input is `unknown` and parsed by a schema before use.
- [ ] No `any`, no unexplained `as`, no `!`, no `@ts-ignore` in the diff.
- [ ] State modelled with discriminated unions; `switch` statements are exhaustive with a `never` check.
- [ ] IDs and units that can be confused use branded types.
- [ ] Exported functions have explicit parameter and return types.
- [ ] `tsc --noEmit` and type-aware lint run in CI.

## Examples

### Before: optional-field soup and a blind cast

```ts
interface Result { loading?: boolean; data?: any; error?: string }

async function getUser(id: string): Promise<Result> {
  const res = await fetch(`/api/users/${id}`);
  const data = (await res.json()) as User;
  return { data };
}
```

### After: parsed boundary, union state, exhaustive handling

```ts
import { z } from 'zod';

const User = z.object({ id: z.string(), email: z.string().email(), role: z.enum(['admin', 'member']) });
type User = z.infer<typeof User>;

type Result<T> =
  | { status: 'ok'; data: T }
  | { status: 'error'; error: string };

export async function getUser(id: string): Promise<Result<User>> {
  const res = await fetch(`/api/users/${encodeURIComponent(id)}`);
  if (!res.ok) return { status: 'error', error: `HTTP ${res.status}` };
  const parsed = User.safeParse(await res.json());
  return parsed.success
    ? { status: 'ok', data: parsed.data }
    : { status: 'error', error: parsed.error.message };
}

function render(r: Result<User>): string {
  switch (r.status) {
    case 'ok': return r.data.email;
    case 'error': return r.error;
    default: { const _never: never = r; return _never; }
  }
}
```

### Strict tsconfig for a Node 22 ESM service

```json
{
  "compilerOptions": {
    "target": "ES2023", "module": "NodeNext", "moduleResolution": "NodeNext",
    "strict": true, "noUncheckedIndexedAccess": true, "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true, "noFallthroughCasesInSwitch": true,
    "verbatimModuleSyntax": true, "skipLibCheck": true, "outDir": "dist", "sourceMap": true
  },
  "include": ["src"]
}
```

## Anti-patterns

- ❌ `const data: any = await res.json()` → ✅ `const data: unknown = await res.json()` then `Schema.parse(data)`.
- ❌ `user!.name` to silence a possible `undefined` → ✅ handle the missing case or narrow with an early return.
- ❌ `{ isLoading: boolean; isError: boolean; data?: T }` → ✅ one discriminated union where impossible combinations cannot be written.
- ❌ `enum Color { Red, Green }` → ✅ `type Color = 'red' | 'green'` or an `as const` object.
- ❌ Duplicating a hand-written interface next to a validator → ✅ derive the type from the schema with `z.infer`.
- ❌ `function first<T>(arr: any[]): T` → ✅ `function first<T>(arr: readonly T[]): T | undefined`.
- ❌ `// @ts-ignore` → ✅ fix the type, or `// @ts-expect-error <ticket/reason>`.

## Output format

When writing code: give complete, compiling TypeScript with imports, then 3–5 bullets on the typing decisions (boundary parsing, unions, generics). When reviewing: list findings by severity — unsound types at boundaries first, then escape hatches (`any`, `as`, `!`), then modelling issues, then style — each with the offending line and the corrected version. Mention any `tsconfig` flag the fix depends on.

## References

- TypeScript Handbook and the TSConfig Reference (typescriptlang.org)
- typescript-eslint "strict-type-checked" configuration
- Zod and Valibot documentation
- "Effective TypeScript" by Dan Vanderkam
