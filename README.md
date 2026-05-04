# Custom Copilot Agent Demo — Subagent Handoff

A minimal repo demonstrating **subagent invocation and handoff** with the GitHub Copilot **coding agent (cloud)**. The point of this demo is the orchestration pattern — *not* the code.

## What's in here

```
.
├── AGENTS.md                              # Primary agent instructions + delegation pipeline
├── .github/agents/
│   ├── bug-fixer.agent.md                 # Subagent: makes one source-code fix, then hands off
│   └── test-validator.agent.md            # Subagent: runs Jest once, reports pass/fail
├── src/calc.js                            # Contains a deliberate, trivial bug
├── tests/calc.test.js                     # Jest tests that fail until the bug is fixed
└── package.json
```

### The bug

`src/calc.js` exports `add(a, b)` that incorrectly returns `a - b`. The tests in `tests/calc.test.js` expect addition. The fix is a one-character change.

## How the demo works

When you ask the Copilot cloud agent something like:

> *"The Jest tests are failing. Please fix them."*

`AGENTS.md` instructs the primary agent to follow this pipeline:

```
primary  ─►  @bug-fixer  ─►  @test-validator  ─►  primary (report)
```

1. **Primary** agent reads the request and invokes **`@bug-fixer`**.
2. **`@bug-fixer`** edits `src/calc.js` (one minimal change) and hands off.
3. **Primary** invokes **`@test-validator`**.
4. **`@test-validator`** runs `npm test` once and returns a pass/fail summary.
5. **Primary** reports the final status and stops.

## Bounded termination

The demo is designed to **always terminate cleanly**:
- `@test-validator` never re-invokes `@bug-fixer`.
- `AGENTS.md` caps `@bug-fixer` at **2 total invocations** per task.

## What to look for in the agent timeline

- Two distinct subagent dispatches (`@bug-fixer`, then `@test-validator`).
- Context passed from each subagent back to the primary agent.
- Clean termination after the second handoff.

## Running locally (optional)

```bash
npm install
npm test    # fails before fix, passes after
```
