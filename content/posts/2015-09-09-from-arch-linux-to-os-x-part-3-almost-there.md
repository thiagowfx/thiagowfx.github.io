---
title: "From Arch Linux to OS X: Part #3: Almost there"
date: 2015-09-09T01:42:28-03:00
draft: true
tags:
  - dev
  - legacy
  - macos
---

[Previous]({{< ref path="2015-09-09-from-arch-linux-to-os-x-part-2-small-stuff" lang="pt" >}}) post.

## Some of the data that your Mac automatically shares with Apple

<https://github.com/fix-macosx/yosemite-phone-home>

And there is nothing you can really do to fix this without installing
third-party programs/applications.

## Startup Manager

- <http://launchd.info/>
- <https://developer.apple.com/library/mac/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html>

At a **first** glance, it looks like systemd is easier to grasp/digest than launchd. XML for configuration files, really?? In 2015???

## An overview of some commands available for the OS X command line

<http://ss64.com/osx/>

## Pacapt: if you don't feel comfortable using *homebrew*

<https://github.com/icy/pacapt>

## Must-have homebrew packages

Install those with a simple `brew install <package name>`.

- ack: easy grepping
- autojump: easy cd
- dtrx: abstracted extraction of compressed files
- gdb: sometimes you need to debug your C programs
- gnupg2: ya know
- git
- mercurial – why not?
- nmap: port scanning stuff
- p7zip
- rcm: easy dotfiles management
- tmux: terminal multiplexing and persistence
- tree: for listing files
- unrar
- watch: for operations that need to be execute repeatedly
- youtube-dl
- zsh, zsh-completions and zsh-syntax-highlighting

*Disclaimer*: those are some of my personal preferences. Of course they may
not suit your purposes.

## Enable Finder 'open terminal here' feature

<https://stackoverflow.com/questions/420456/open-terminal-here-in-mac-os-finder>

## Terminal.app theme

I like the [base16](https://github.com/chriskempson/base16) theme, so I could
find [this](https://github.com/mdo/ocean-terminal) variant that worked well for
me. I use the grml prompt as my zsh prompt, and it was horrible with
Terminal.app, both with the default and the Pro theme. It worked okay with
iterm2 IIRC, but since I'm using Terminal.app now, it was easier to simple
change the theme. [Upstream](https://twitter.com/mdo/status/552252956611858432).

## Some finder shortcuts

- SPACE usually means to preview the selection
- ENTER renames the selection
- CMD+UP goes to the parent of the current directory
- CMD+O opens the selection. This is what you'd intuitively think that ENTER does...alternatively, use CMD+DOWN. I find the first option slightly more intuitive, probably because of my previous vim/emacs experience. [Source](http://pragmactic-osxer.blogspot.com/2007/07/keyboard-shortcut-to-start.html).
