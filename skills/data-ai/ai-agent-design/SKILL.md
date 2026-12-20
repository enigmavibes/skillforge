---
name: ai-agent-design
description: Design reliable LLM agents by choosing the simplest workable architecture, designing clear tools, structuring the agent loop, managing context, adding guardrails and human-in-the-loop checkpoints, and evaluating end-to-end. Use when building an AI agent or assistant that calls tools, deciding between a workflow and an agent, or debugging agents that loop, stall or take unsafe actions.
license: MIT
metadata:
  title: AI Agent Design
  topic: agents
  tags: ai-agents, llm, tool-use, agent-loop, context-engineering, guardrails, human-in-the-loop
  version: 1.0.0
  author: enigmavibes
---

# AI Agent Design

Build agents that finish real tasks safely and predictably. Start with the least autonomy that solves the problem, give the model a small set of excellent tools, manage its context deliberately, put humans in front of irreversible actions, and measure task success on realistic scenarios.

## When to use

- Building an assistant or automation that calls tools, APIs, code or browsers.
- Deciding between a fixed workflow (prompt chain, router) and an autonomous agent.
- Designing multi-agent or subagent systems.
- An agent loops, forgets instructions, picks the wrong tool, or does something risky.

## When not to use

- A single prompt solves the task → use `prompt-engineering`.
- Designing an MCP server's tools specifically → use `mcp-server-design`.
- Building the eval harness in depth → use `llm-evals`.
- Document Q&A without actions → use `rag-systems`.

## Workflow

1. **Specify the task and its boundaries.** Inputs, the end state that means "done", allowed actions, forbidden actions, budget (steps, tokens, money, time).
2. **Pick the lowest autonomy that works.** Single call → prompt chain → routing → orchestrator-workers → autonomous loop. Use an agent only when the path cannot be known in advance.
3. **Design the tools.** Few, well-named, well-documented, with typed inputs and informative outputs and errors (see best practices).
4. **Write the system prompt.** Goal, context, tool-use policy, when to ask the user, when to stop, output expectations.
5. **Implement the loop.** Model → tool calls → results → model, with step limits, timeouts, retries and structured logging of every turn.
6. **Add guardrails and checkpoints.** Permission levels per tool, confirmation for irreversible or external actions, input/output filters, sandboxing.
7. **Manage context.** Decide what persists (memory, notes, todo list), what gets summarized or cleared, and what goes to subagents.
8. **Evaluate on scenarios.** 20–100 realistic tasks in a resettable environment; measure success rate, steps, cost, unsafe-action rate; read traces.
9. **Ship gradually.** Shadow mode or human approval first, then widen autonomy as metrics prove reliability.

## Best practices

### Architecture

- **Prefer workflows when steps are known.** Deterministic code orchestrating LLM calls is cheaper, faster and easier to test than a free-roaming agent.
- **One capable agent before many.** Multi-agent systems multiply cost (often 3–15× tokens) and failure modes; use subagents for parallelizable research or to isolate large context, not for role-play org charts.
- **Keep the loop simple and visible.** A plain while-loop over model calls with tool dispatch is easier to debug than heavy frameworks; adopt a framework (or an agent SDK) when it clearly saves work.

### Tool design

- **Fewer, higher-level tools.** `schedule_meeting(attendees, window)` beats exposing `list_calendars`, `get_free_busy`, `create_event` separately when the agent always chains them.
- **Write descriptions for a new colleague:** what it does, when to use it vs similar tools, parameter formats with examples, what it returns, side effects.
- **Return what the model needs, not raw dumps.** Concise, human-readable fields, stable IDs, truncated with a hint ("showing 20 of 340; refine with `status`").
- **Make errors actionable.** "Date must be ISO 8601, e.g. 2026-12-20" lets the model self-correct; a stack trace does not.
- **Make actions idempotent** where possible (idempotency keys) so retries do not double-charge or double-send.

### Context management

- **Context is a budget.** Long, noisy histories degrade accuracy. Keep tool outputs compact, clear stale tool results, and summarize (compact) long runs.
- **Externalize state.** A todo list, scratch notes file or structured state object lets the agent stay on track across many steps and resume after compaction.
- **Load knowledge just in time.** Give the agent search/read tools and short pointers instead of preloading every document.
- **Delegate to subagents with a crisp brief** and get back a condensed result, keeping the main context clean.

### Guardrails and human-in-the-loop

- **Classify every tool by risk:** read-only, reversible write, irreversible/external (payments, emails, deletions, deployments). Require human confirmation for the last class.
- **Least privilege.** Scoped credentials, per-tool allowlists, sandboxed code execution, network egress limits.
- **Treat tool outputs as untrusted.** Web pages, emails and files can contain prompt injections; never let content from tools grant new permissions.
- **Hard limits:** max steps (e.g. 30–50), max spend, timeouts, loop detection (same tool + same args 3× → stop and report).
- **Escalate gracefully.** The agent should ask for clarification when the request is ambiguous and stop with a clear report when blocked.

### Evaluation and observability

- **Trace everything:** prompts, tool calls, arguments, results, latency, tokens, cost — per run and per step.
- **Grade outcomes in the environment** (did the file change, did the test pass, is the ticket correct) plus trajectory quality (unnecessary steps, unsafe attempts).
- **Run each scenario several times;** agent success is stochastic — report success rate, not a single run.

## Checklist

- [ ] Task, done-criteria, allowed/forbidden actions and budget written down.
- [ ] Simplest architecture chosen; agent autonomy justified.
- [ ] Tools are few, clearly described, typed, with concise outputs and actionable errors.
- [ ] System prompt covers goal, tool policy, when to ask, when to stop.
- [ ] Step, time and cost limits; loop detection.
- [ ] Risk tiers per tool; human confirmation on irreversible/external actions.
- [ ] Least-privilege credentials; sandboxing; tool output treated as untrusted.
- [ ] Context strategy: compaction, external state, subagents where useful.
- [ ] Scenario eval suite with repeated runs; traces logged.
- [ ] Gradual rollout plan.

## Examples

### Minimal agent loop (pseudocode)

```python
MAX_STEPS, history = 40, [system_prompt, user_task]
for step in range(MAX_STEPS):
    reply = model.generate(history, tools=TOOLS)
    history.append(reply)
    if not reply.tool_calls:
        return reply.text                      # final answer
    for call in reply.tool_calls:
        tool = TOOLS[call.name]
        if tool.risk == "irreversible" and not ask_human(call):
            result = {"error": "User declined. Propose an alternative or stop."}
        else:
            result = safe_execute(tool, call.args, timeout=30)   # validates args, catches errors
        history.append(tool_result(call.id, truncate(result, 4_000)))
    if detect_loop(history) or over_budget():
        return report_blocked(history)
    history = maybe_compact(history)           # summarize old turns past a token threshold
return report_blocked(history, reason="step limit")
```

### Tool description: before → after

- Before: `search(q)` — "Searches stuff."
- After: `search_tickets(query, status="open"|"closed"|"any", limit≤50)` — "Full-text search over support tickets. Use for finding existing tickets before creating a new one. Returns id, title, status, updated_at, 200-char snippet. For a known ticket id use `get_ticket` instead."

## Anti-patterns

- ❌ Autonomous agent for a fixed 3-step process → ✅ a prompt chain in code.
- ❌ 40 thin API-wrapper tools → ✅ 5–12 task-level tools with clear boundaries.
- ❌ Dumping full JSON API responses into context → ✅ trimmed, relevant fields with pagination hints.
- ❌ Agent sends emails or deletes data without confirmation → ✅ human approval on irreversible actions.
- ❌ No step limit → ✅ step, time and cost budgets with loop detection.
- ❌ Evaluating with one demo run → ✅ scenario suite, repeated runs, success rate and trace review.

## Output format

Provide: an architecture choice with justification, the tool list (name, purpose, inputs, outputs, risk tier), the system prompt, loop and guardrail design (limits, confirmations, sandboxing), context strategy, and the evaluation plan with target metrics. For debugging, analyze traces and give root cause → fix pairs ordered by impact.

## References

- Anthropic, "Building Effective Agents" and "Effective context engineering for AI agents"
- OpenAI, "A practical guide to building agents"
- OWASP Top 10 for LLM Applications (excessive agency, prompt injection)
- ReAct: Yao et al., "Synergizing Reasoning and Acting in Language Models" (2022)
