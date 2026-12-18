# Blog Post Writing Style

Detailed style guide derived from analysis of existing posts. See `AGENTS.md` for repo conventions.

**Source material**: derive style only from posts written by hand. Posts tagged
`bloggify` were drafted by the `/bloggify` skill — exclude them when re-deriving
this guide.

## Structure

- **Frontmatter**: Minimal YAML — `title`, `date`, and `tags` only. No description, summary, or images. Exception: reply posts (see Openings) also carry `categories: commentary` and `external_link`.
- **Title**: Lowercase for technical posts. Often namespaced with a colon (e.g. "pre-commit: pin dependencies with --freeze", "starship: github PR prompt"). Short personal or `serenity` posts may use title case ("Socks", "Goodbye"). Reply posts use `Reply to: {original title}`.
- **Length**: 10–85 lines of markdown, most under 50. Strong preference for brevity. Micro-posts (a quote and a reaction, a single musing) are fine at 10–20 lines.
- **Sections**: Most posts have no headings at all. Structure is implicit and flows naturally:
  1. Optional `[Previously]({{< ref "..." >}}).` backlink to related earlier posts
  2. A bold **Problem statement** question or **Today I learned** opener (one sentence)
  3. Short prose paragraph setting context (1–3 sentences)
  4. Code block(s) showing the solution, command output, or diff
  5. Short closing remark (0–2 sentences), sometimes a link to an upstream issue
- **Code ratio**: Code blocks (shell commands, diffs, YAML, config files) constitute 50–80% of the content. Let the code speak for itself.

## Tone and Voice

- Direct and casual first person, as if talking to a peer developer ("I couldn't resist creating a pre-commit hook for this", "Oh well.", "Can't do.")
- Understated confidence. Present solutions matter-of-factly, without overselling.
- Personal but not overly so. Mention motivation briefly and move on.
- No hedging. Don't say "one might want to consider" — say "Here's how." or "Use X."
- **Avoid "you"**: Prefer "we", or "one", or conjugate the verb in the past. Never address the reader as "you".
- **Humor, sparingly**: self-deprecating asides and rhetorical closers ("Why do I (still) have a job anyway?!", "(citation needed)"). One per post at most.
- Never say "In this post, I will..." or "Have you ever wondered..." or "Let me walk you through..."

## Technical Content

- **Show, don't explain**: Ask the problem as one bold question → show the actual command/config/code → show the actual output → optionally show what didn't work first.
- **Real output**: Paste actual terminal output, git diffs, commit hashes, file paths. Not sanitized toy examples.
- **Shell prompt**: `%` for zsh, `$` for bash, `#` for root. A transcript may instead paste the real prompt verbatim, including exit codes, when the terminal state is the point of the post; use a bare code fence (no language) for these mixed transcripts.
- **Blockquotes**: Use `>` for quoting external documentation or project descriptions, not paraphrasing.
- **Links to upstream**: Regularly link to GitHub issues, PRs, official docs, and related blog posts.
- **Internal cross-references**: Use `{{< ref "..." >}}` Hugo shortcodes.

## Storytelling

- **Understated pride**: Show the git shortlog or diff as proof, not lengthy explanations of significance.
- **Brief personal context, then move on**: One paragraph of backstory at most.
- **Journey over destination** (when relevant): Show what was tried first, why it failed, then what worked. Always compact.
- **Series linking**: Start with `[Previously]({{< ref "..." >}}).` — a single word link. No recaps.
- **Tools as extensions of self**: "I needed X, so I built Y."

## Openings

Use one of these patterns:

- **Bold problem statement**: `**Problem statement**: [one question]?` — most common. Always use a question.
- **TIL**: `**Today I learned**: [tool/feature/technique].`
- **Previously link**: `[Previously]({{< ref "..." >}}).` — for follow-up posts
- **Declarative statement**: "I just added X." / "Y has been released." / "Today is my last day at X."
- **Reply post**: the original author's name, then a blockquote from their piece, then a one-sentence reaction ("Words of wisdom.", "In fact, it's brilliant and simple."). No problem statement.
- **Jump straight in**: No preamble whatsoever

Never: "In this post, I will...", "Have you ever wondered...", "Let me walk you through..."

## Closings

- A single sentence of reflection, or a link to an upstream issue, or nothing at all (post ends after the last code block).
- Data as proof: a short list of real numbers (e.g. PR counts per year) can carry the point, followed by one dry observation.
- A footnote can land the punchline (`[^1]: By far.`).
- Never: "In conclusion...", "To summarize...", "I hope this was useful..."
