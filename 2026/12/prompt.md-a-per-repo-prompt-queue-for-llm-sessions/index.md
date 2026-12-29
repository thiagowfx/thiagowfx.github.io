---
title: "PROMPT.md: a per-repo prompt queue for LLM sessions"
url: https://perrotta.dev/2026/12/prompt.md-a-per-repo-prompt-queue-for-llm-sessions/
last_updated: 2026-12-13
---


**Problem statement**: where do we park prompts and ideas for future LLM
sessions, before they are forgotten?

My answer: a `PROMPT.md` at the root of the repo. One file per repo, holding
a queue of prompts, questions, and TODOs to hand to an agent later. Plain
text, no required structure. A real one:

```markdown
Let's start to version the app. I'd like the minor version to be bumped upon
every new major feature. Right now we're git pushing without ever bumping the
version.

pi --session 01a26bd8-2822-71f9-8eb8-e4996da8c884
Would it be possible to eventually automate subsequent app upgrades in a just
recipe, one-shot?
```

An entry can reference a past session. The agent resumes it for context
instead of starting cold.

Two pieces make the practice work. First, teach the agent the convention, in
the global `AGENTS.md`:

```markdown
## PROMPT.md files

A repo can have a `PROMPT.md` at its root, in any directory. It holds a
queue of prompts, questions, and TODOs that I will give to an LLM in a
later session.

- When you work in a repo, check for a `PROMPT.md` at its root. It shows
  what is on my mind for that repo.
- Entries are inputs for future sessions. Do not act on them unless I pick
  one.
- An entry can reference a past session, e.g. `pi --session <id>`. Resume
  that session for context when I pick the entry.
```

Second, keep the queue out of version control, in the global gitignore:

```text
# LLM prompt queues (per-repo scratch files for future agent sessions)
PROMPT.md
```

```shell
% git check-ignore -v PROMPT.md
/Users/tperrotta/.gitignore_global:198:PROMPT.md	PROMPT.md
```

The file is scratch space, not documentation. Entries leave the queue when
they become real sessions.

I'll probably create a `/whats-next` skill to complement the prompt file.

