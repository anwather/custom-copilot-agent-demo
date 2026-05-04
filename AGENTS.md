# AGENTS

This repository is a **demonstration** of GitHub Copilot cloud agent **subagent handoff**. Its purpose is to show how a primary coding agent delegates work to specialized subagents and how those subagents pass context back — *not* to be a real-world application.

## Project conventions

- Language: JavaScript (Node.js)
- Test runner: Jest (`npm test`)
- Source code: `src/`
- Tests: `tests/`
- Do not introduce new dependencies.
- Keep changes minimal and focused on the failing test(s).

## Subagents

Two custom subagents are defined under `.github/agents/`:

| Subagent           | Role                                                              |
| ------------------ | ----------------------------------------------------------------- |
| `@bug-fixer`       | Reads failing tests and edits source code to fix the bug.         |
| `@test-validator`  | Runs the Jest test suite once and reports pass/fail to the caller.|

## Delegation pipeline

When asked to fix a failing test, the primary agent **must** follow this fixed pipeline:

```
primary  ─►  @bug-fixer  ─►  @test-validator  ─►  primary (report result)
```

Rules:
1. The primary agent invokes `@bug-fixer` to attempt a fix.
2. After `@bug-fixer` returns, the primary agent invokes `@test-validator` to verify.
3. `@test-validator` runs the suite **once** and returns a summary. It must **not** invoke `@bug-fixer`.
4. If tests pass, the primary agent reports success and stops.
5. If tests still fail, the primary agent **may** invoke `@bug-fixer` **at most one more time**, then re-run `@test-validator`, then stop regardless of outcome.

### Termination cap

`@bug-fixer` may be invoked **at most 2 times total** per task. After the second invocation, the primary agent must stop and report the final state — even if tests are still failing. This guarantees the demo terminates cleanly.

## What to look for in the timeline

When running this demo against the Copilot cloud agent, observe:
- The primary agent dispatching to `@bug-fixer` (first handoff).
- `@bug-fixer` returning with a code change.
- The primary agent dispatching to `@test-validator` (second handoff).
- `@test-validator` returning a pass/fail summary.
- The primary agent terminating cleanly.
