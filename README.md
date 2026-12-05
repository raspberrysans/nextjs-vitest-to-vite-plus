# Next.js + Vitest → Vite+

A small Next.js 15 app that reproduces, one commit per step, the migration described in
[Migrating a production Next.js app to Vite+: a field guide](POST_URL).

It has the same setup as the production app the post is about: ESLint through `next lint`,
Vitest with a separate `vitest.config.ts`, `"jsx": "preserve"` in tsconfig, `globals.browser`
in the ESLint config, and an ESLint block that uses `ignores` to keep a library's internals
private.

## The steps

| Commit     | What changes                                                                                                     |
| ---------- | ---------------------------------------------------------------------------------------------------------------- |
| `Baseline` | Next.js 15, Vitest 3, ESLint 9                                                                                   |
| `Step 0`   | Vitest 3 → 4. `.tsx` tests fail until `esbuild: { jsx }` becomes `oxc: { jsx: { runtime } }`                     |
| `Step 1`   | `vp migrate` output, **committed unedited** so you can see exactly what it does                                  |
| `Step 2`   | The four hand fixes: one config file, `env.browser` instead of 1,100 globals, restored `ignores`, scripts and CI |

Compare any two steps:

```sh
git log --oneline
git diff step-0 step-1                     # what vp migrate generated
git diff step-1 step-2                     # what I fixed by hand
```

Step 3 in the post (formatting the whole repo with `vp fmt`) has nothing to change here,
because this repo is small and was already formatted.

## Try it

```sh
npm ci
npx vp check
npx vp test run
npx next build
```

Requires Node `^22.18.0 || ^24.11.0 || >=26.0.0`. Tested with Node 24.13 and vite-plus 1.9.0.
