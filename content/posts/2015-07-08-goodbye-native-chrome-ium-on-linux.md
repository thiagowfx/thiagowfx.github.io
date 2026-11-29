---
title: "Goodbye, (native) Chrom{e,ium} on Linux"
date: 2015-07-08T16:14:13-03:00
draft: true
tags:
  - dev
  - docker
  - legacy
  - linux
---

Chrom{e,ium} is a little beast that loves to eat up your system memory. And
don't even try to put the blame on add-ons, a vanilla version of the browser
will equally consume up your system RAM all the way down (citation needed).

There was a problem, though. I've been using it as my main web browser for
several months. So I have bookmarks, configs, ... and so on, everything in
there. So what?

For months, I've been searching for a "solution" to this. Not sure if I should
call it a solution, because it is just a fancy way of approaching the problem.
Anyways...Jeez[^1], it works flawlessly and awesomely (does this expression
exist?).

**VIRTUALIZATION**

...[docker](http://docker.com/) comes to the rescue. Inspired by [this
post](https://blog.jessfraz.com/post/docker-containers-on-the-desktop/)[^1],
I'm now running Chromium inside docker. This works across any operating system
that supports docker, and makes it unnecessary to install Chromium natively in
your host platform.

Yeah, of course there is an example:
<https://www.youtube.com/watch?v=S9_pDMC0ses>

Under the scenes:

- I have an alias "t-dc-chromium" which starts chromium under docker. There is
  no "chromium" executable on my system. Of course, I could have aliased this to
  "chromium", but there is a reson for it to have a "t-dc" prefix, it is mainly
  to be consistent with my [dotfiles](https://github.com/thiagowfx/dotfiles)
  workflow. [My Docker
  templates](https://github.com/thiagowfx/dotfiles/blob/master/.templates.d/docker)
  contain the alias. "t-" stands for "template" and "dc" is "docker container".
  Aliasing makes it effortlessly to remember otherwise long commands.
- I run Arch Linux, but this chromium is running under a debian docker
  container. It could be running under any other operating system I would like;
  it would be just a matter of creating an appropriate Dockerfile for it.
- Docker containers are very inexpensive in terms of performance cost and memory
  consumption.
- Also, docker provides an additional layer of isolation / security for me. It
  makes chrome run completely isolated from the other applications in my
  desktop. In particular, I can kill it this way: *docker rm -f "chromium".* In
  theory, it doesn't lock up other desktop apps – at least not in the same way
  as it would if it were running natively.
- Finally, docker has a '--memory' switch. I'm using '--memory 1gb', which means
  this piece of memory eater won't bother me anymore. Yaaaay! It is also
  possible to limit other resource usages (citation needed).

## Tutorial?

Okay, if you want to do that too, and supposing you're running any (decent)
Linux distribution...you should:

1. install docker. Usually with apt-get, yum, and so on. Maybe your distro
   doesn't have a docker package. In this case, consult the official docker
   documentation for a suitable installation method for you.
2. start the docker daemon. Usually a 'sudo systemctl start docker' or a 'sudo
   /etc/init.d/docker start' would do it. That depends on your system.
3. pull the [jess/chromium](https://registry.hub.docker.com/u/jess/chromium/)[^2]
   docker image. This way: *docker pull jess/chromium*. It will consume
   some disk space, but disk is cheap nowadays. However, if you're using a small
   SSD, beware.
4. now, it is just a matter of running the container you just pulled using the
   appropriate switches for docker. I use the one I indicated in a previous
   link, but you could adapt it for your own needs.

In a future reboot, you will only need to repeat step 4 (supposing you enabled
docker to start automatically with your system). Using an alias makes it a
breeze.

## Wrapping up

This idea is by no means original. As I said, I "lended" it from [Jess
Frazelle's
post](https://blog.jessfraz.com/post/docker-containers-on-the-desktop/).
However, unlike this post, I have no intentions of running everything in my
desktop under docker. Yeah, it is fun, but not really necessary for my workflow.

Finally, you wonder, does this resolve the memory problem? Of course not, this
is inerent to Chromium. However, I find this makes it better in terms of "damage
control" (by limiting the available memory for Chromium) and for isolation of
the main system.

[^1]: pun intended, can you spot it?

[^2]: there is also a chrome image (jess/chrome), should you want it
