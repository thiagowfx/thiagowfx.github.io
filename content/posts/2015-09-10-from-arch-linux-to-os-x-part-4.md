---
title: "From Arch Linux to OS X: Part #4"
date: 2015-09-10T05:41:59-03:00
draft: true
tags:
  - dev
  - legacy
  - macos
---

[Previous]({{< ref "2015-09-09-from-arch-linux-to-os-x-part-3-almost-there" >}}) post.

## /tmp

<https://superuser.com/questions/187071/in-mac-os-x-how-often-is-tmp-deleted>

It is not deleted after every reboot...but after three unused days instead, in a
cron-like manner. Interesting, huh?

In OS X, it also feels natural to use the Desktop folder as a temporary
directory.

## Hidden files in finder

<https://apple.stackexchange.com/questions/34871/how-to-view-root-directory-and-subdirectories-in-finder>

See also: man chflags.

## Python

- `pip install virtualenv`
  - e.g. for python2: `pip -p python2 venv`
    - Alternatively: `pip -p $(which python2) venv`
  - e.g. for python3: `pip -p python3 venv`

## Window Management

[ShiftIt](https://github.com/fikovnik/ShiftIt) looks like a nice option, however
[Spectacle](https://spectacleapp.com/) supersedes it in a better way. Both of
them are open source and they allow you to do basic window management with the
keyboard. For now, I'm satisfied with Spectacle. However, there are tons of
window manager wannabes out there for OS X. Most of them are paid apps – so they
are not worth of your time(/money!). Though of course, we could try to get them
for free anyway, but again, don't do that, prefer to stick with the free –
    specially if open source too – applications instead. Here are a few
    additional links on that topic (warning: bloat):

- <https://alternativeto.net/software/spectacle/?platform=mac>
- <http://www.slant.co/topics/526/~what-is-the-best-window-manager-for-mac>

## Security

- <https://s3.amazonaws.com/s3.synack.com/Synack_Shakacon_OSX_Malware_Persistence.pdf>

## Index of (free) software for OS X

- <http://www.zwodnik.com/software/os-x/>
