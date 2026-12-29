---
title: "ghq: a home for git clones"
url: https://perrotta.dev/2026/12/ghq-a-home-for-git-clones/
last_updated: 2026-12-26
---


**Problem statement**: where should git clones live on disk?

[ghq](https://github.com/x-motemen/ghq) gives them a canonical home:
`<root>/<host>/<owner>/<repo>`. The root is one line in `~/.gitconfig`:

```shell
% git config --get ghq.root
~/src
```

The default directory is `~/ghq`.

`ghq get` clones into it. `owner/repo` or a full URL both work:

```shell
% ghq get thiagowfx/.dotfiles
```

The repo lands at `~/src/github.com/thiagowfx/.dotfiles`. `ghq list` shows
everything it manages; `-p` prints full paths:

```
% ghq list -p | head -3
/Users/tperrotta/src/github.com/thiagowfx/.dotfiles
/Users/tperrotta/src/github.com/thiagowfx/homebrew-taps
/Users/tperrotta/src/github.com/thiagowfx/pancake
```

Existing checkouts migrate into the layout:

```shell
% ghq migrate ~/old-clones/somerepo
```

A zsh [named directory](https://zsh.sourceforge.io/Doc/Release/Expansion.html#Filename-Expansion)
makes jumps short. One `hash -d` per owner:

```shell
hash -d thiagowfx=~/src/github.com/thiagowfx
```

```
% cd ~thiagowfx/.dotfiles && pwd
/Users/tperrotta/src/github.com/thiagowfx/.dotfiles
```

The clone destination is no longer a decision.

## Human voice

This setup splits the boundary between personal and work directories very well.

It allows me to have top-level `Justfile`, `.mrconfig`, `README.md` and
`AGENTS.md` per forge org.

`ghq list | grep <repo>` is handy to find by name where a repo is.

