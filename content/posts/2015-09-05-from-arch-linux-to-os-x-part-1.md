---
title: "From Arch Linux to OS X: Part #1"
date: 2015-09-05T19:41:13-03:00
draft: true
tags:
  - dev
  - legacy
  - macos
---

[Previous]({{< ref "2015-09-04-from-rolling-release-arch-linux-to-os-x-10-10-part-0" >}}) post of this series.

## Find My Mac

If you ever lose your hardware for some reason...

<https://support.apple.com/en-us/HT204756>
*Caveat*: your location must be shared with Apple. Of course...

## Wipe the Dashboard (or at least pretend to wipe it)

<http://www.tekrevue.com/tip/disable-dashboard-os-x/>

Really. It is entirely useless. Three things from it are available elsewhere:
(a) calendar (app); (b) temperature (notifications center); (c) calculator -->
python prompt!

## Enable FileVault

Why, you ask?

- <https://apple.stackexchange.com/questions/18757/what-are-the-implications-in-speed-and-battery-life-while-using-filevault-2>
- <http://coolestguidesontheplanet.com/reset-forgotten-admin-password-mac-osx/>
- <https://support.apple.com/en-us/HT204837>
- <http://www.theguardian.com/technology/2014/oct/17/apple-defies-fbi-encryption-mac-osx>
- *Bonus*: <https://itnerd.wordpress.com/2008/05/22/how-to-take-your-laptop-through-us-customs/>

But only if you're a privacy/security freak like me. Also, this way you prevent
a random person from just rebooting your Mac into recovery mode and then
changing the default password of your account with a simple *resetpassword* in
the terminal. By the way, Linux users are vulnerable to a similar issue if they
don't use some encryption scheme such as dm-crypt.

**Note**: can't say I recommend it, but I'm testing it right now.

## OS X Guide

<http://sourabhbajaj.com/mac-setup/Homebrew/Cask.html>

Well curated. But you should still pay attention to what is written in there.
Don't just blindly follow all the instructions. You don't need everything that
is listed in there.

Also, the list of programs listed in the Cask part of the guide are somewhat
serendipitous. In particular, I liked one called *Caffeine*. I also liked
another one called *Cheatsheet*.

## On mastering hotkeys

You should definitely learn how to movement the cursor through text. Option +
arrows moves by word, and options + delete deletes a world (like Ctrl+Bksp on
PCs). Fn + arrow keys are also extremely useful. Last but not least, Cmd-Delete
kiils a like backward (like C-w on bash).

There is much more than that, see the previous post of this series and randomly
make google searches about them. What I'll say is that after two weeks or so
using this Mac, I feel I already pseudomaster the hotkeys. At least the ones I
use most.

## Do's and Don't's: again

- I did a brew install coreutils but I reversed that. Gotta get used to the BSD
  userland.
- It is a good idea to buy a case for your hardware.
- Terminal.app isn't all bad, after all. I uninstalled iterm to try to use it.
  However, iterm is good indeed.
- Use Hot Corners, they are awesome!
- I still miss tiling manager facilities. I should try spectacle and amethyst in
  a future post.
- Don't clutter your top system bar with useless indicators.
- I still miss some stats in the system bar. Will fix that soon.
- zsh is awesome in OS X too. Use *chsh* to change the default system shell to
  it then be happy. Of course, bash is still awesome, please leave it around if
  don't want to mess with your system.
- Some BSD applications are entirely different from their GNU counterparts. A
  few examples I could notice: dd, sed (gnu sed != bsd sed), tar, fdisk. You can
  find a few incompatibilities depending on what you might try to do with them.
- Periodically do a brew cleanup, brew doctor and brew list for maintenance
  purposes.

## Is this post too short for you?

- <https://github.com/drduh/OS-X-Yosemite-Security-and-Privacy-Guide>

## What's next?

Here are a few things I intend to do:

- Window Management.
- System bar information.
- Software, software, software.
- Linux (...)
- Server facilities.
