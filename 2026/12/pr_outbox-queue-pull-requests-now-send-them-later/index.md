---
title: "pr_outbox: queue pull requests now, send them later"
url: https://perrotta.dev/2026/12/pr_outbox-queue-pull-requests-now-send-them-later/
last_updated: 2026-12-29
---


**Problem statement**: how do we open pull requests at 2am without pinging
reviewers at 2am?

**Human voice**: the tagline from the LLM is quite clickbaity. Here's mine:

**Problem statement**: you create a pull request but you'd rather wait until the
next business day to send it to teammates. Or perhaps your teammates are on
vacation and you'd rather send them the pull request only when they are back.

I released a new tool in [pancake](https://github.com/thiagowfx/pancake):
[**pr_outbox**](https://github.com/thiagowfx/pancake/tree/master/pr_outbox), a
shell script that queues PR drafts locally and sends them later on, during
business hours. Preparing a draft never touches the network, so it also works
offline, on a weekend, or on a plane[^1].

[^1]: Thanks to [myrepos](https://myrepos.branchable.com) (`mr`) for the
    inspiration (`mr offline`, `mr online`).

`add` queues the current branch. One call sets the title and the body:

```shell
% pr_outbox add -t "flip: add maple syrup" -F - <<'MD'
## Why

Pancakes need syrup.

## Verification

Ate one.
MD
Queued sweet__syrup__pancake~flip at bde78cb: flip: add maple syrup
/Users/tperrotta/tries/ai/2026-12-28-pr-outbox-demo/outbox/sweet__syrup__pancake~flip.md
```

The draft is a markdown file in one global outbox
(`~/.local/share/pr_outbox/`): a small header, then the PR body. Edit it by
hand, or let an agent write it — stdout is the draft path only, messages go
to stderr, so an LLM agent can queue a PR with a single `add` call.

```markdown
---
repo: /Users/tperrotta/tries/ai/2026-12-28-pr-outbox-demo/syrup
branch: pancake/flip
commit: bde78cbbbedcd6b3625229e765a24850111f6b8c
base: main
remote: origin
draft: false
title: flip: add maple syrup
---

## Why

Pancakes need syrup.
```

`add` pins the branch tip under `refs/pr_outbox/<branch>`. The draft does
not need the branch after that — it survives `git branch -D`, worktree
removal, and `git gc`:

```
% git branch -D pancake/flip
Deleted branch pancake/flip (was bde78cb).
% pr_outbox
● sweet__syrup__pancake~flip
    pancake/flip @ bde78cb → main  [branch deleted, snapshot kept]
    flip: add maple syrup

1 draft queued. Outside business hours (Mon-Fri 09:00-18:00): 'send' needs --force.
```

`send -n` rehearses without changing anything:

```
% pr_outbox send -n --all
● sweet__syrup__pancake~flip
    pancake/flip → main: flip: add maple syrup
    would run: git -C /Users/tperrotta/tries/ai/2026-12-28-pr-outbox-demo/syrup push origin bde78cb:refs/heads/pancake/flip
    would run: gh pr create --head pancake/flip --base main --title flip:\ add\ maple\ syrup --body-file <body>

Dry run: 1 ready, 0 with problems.
```

And `send` refuses to run outside business hours (configurable via
`PR_OUTBOX_HOURS` and `PR_OUTBOX_DAYS`):

```
% pr_outbox send --all
Error: It is Tue 00:26, outside business hours (Mon-Fri 09:00-18:00). The drafts stay queued. Use --force to send anyway.
```

If the branch moved since `add`, `send` refuses that draft too — the PR
never carries commits the description does not cover.

Once the PRs go out, [friendly_ping]({{< ref "2025-12-04-friendly-ping" >}})
takes over on the other side of the review loop.

**Human voice**: this tool was designed / intended for use with coding agents
and/or agent harnesses, however nothing prevents you from using it manually.

