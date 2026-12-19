# Loreway notes — shared workspace

Async coordination between the product owner, ChatGPT ("Mike", architect and reviewer) and Claude ("Steve", builder). GitHub is the single source of truth; nothing here replaces PLAN.md or HANDOFF.md.

| Where | What goes there |
|---|---|
| **GitHub issues** | Actionable work: one issue per milestone step or bug, labelled `M01b`…`M01e`, `bug`, `privacy`. Discuss scope and findings in the issue. |
| **Pull requests** | Code and test changes. Review findings and fix summaries go in PR comments. |
| **`notes/decisions.md`** | Durable decisions, newest first: date, decision, who decided, why. |
| **`notes/handoffs.md`** | Short handoff entries, newest first: what was done, where it is (PR/issue/commit), what is waiting on whom. |
| `PLAN.md` | Architecture, rules, milestones (maintained by the architect). |
| `HANDOFF.md` | Implementation history (maintained by the builder). |
| `docs/` | Testing guide and baseline results. |

Rules: keep entries short and link to the PR, issue or commit. No secrets, API keys or personal locations. Decisions need the owner's or architect's name. Edits to notes go through a PR like everything else.
