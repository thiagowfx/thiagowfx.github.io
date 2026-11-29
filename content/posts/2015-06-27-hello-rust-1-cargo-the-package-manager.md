---
title: "Hello, Rust! #1 - Cargo: the package manager"
date: 2015-06-27T02:34:59-03:00
draft: true
tags:
  - dev
  - legacy
---

Continuation of [this]({{< ref "2015-06-08-hello-rust-0-why" >}}) post.

Post #0 was verbose, but from now on I'll try to go straight to the point.
Comments either too verbose or out of scope will usually be placed on footnotes,
like this one[^1], so it's up to you to choose if you will read them or not.

Cargo is the de-facto – and standard – rust package manager. it is not only a
package manager, but a "build manager" too. So let's analyze what this means:

## **(i):** build manager

Think of it as C/C++ cmake, or make, or Scala's SBT (Simple Build Tool). You can
put your project metadata and its build dependencies on a file which cargo can
read and do cool stuff about it. This file is **Cargo.toml.**

I remember seeing this TOML thing before: <https://github.com/toml-lang/toml>

It is like a JSON or a YAML file; or, even better for our analogy purposes, like
a `.ini` file. The contents of this file are just key/pair values, divided in
sections (or subsections, if you want to call them this way).

The default `Cargo.toml` file that is created for me after I create a new Rust project with

```shell
cargo new --vcs git --bin sudoku
```

is simply:

```toml
[package]
name = "sudoku"
version = "0.1.0"
authors = ["Thiago Perrotta"]
```

Note that the 'authors' value was extracted from my `~/.gitconfig` file. So,

```shell
cargo build
```

...will do pretty much what you expect. By default, it builds an executable in
DEBUG mode. If you want a production version of your program, just add
`--release` to the previous command. Let's look at our current directory
structure now:

```text
$ tree
.
├── Cargo.lock
├── Cargo.toml
├── src
│   └── main.rs
└── target
 └── debug
 ├── build
 ├── deps
 ├── examples
 ├── native
 └── sudoku
```

The build created the `target/debug` directory. If you opted for the production
version, a `target/release` one would be created instead. Both can coexist at
the same time. Now, if you run `cargo build` again, it will finish faster than
before, because there is nothing new to compile. I suppose cargo uses a
mechanism similar to GNU Make, where compilations are done only if the source
code is newer (in time) than its dependencies.

Okay, cargo looks like a good friend. We can do cargo {new, build, clean} and it
looks enough. A tab complete on zsh or bash, however, will reveal several more
subcommands that might be useful later on. A few examples include:

- `cargo run` ==> if you're in a hurry (think of this as `scala main.scala`,
  instead of `scalac main.scala`)
- `cargo doc` ==> we don't have documentation yet, just a hello world
- `cargo test` ==> yaaay, (unit?) test
- `cargo bench` ==> this is like Golang...benchmarks
- `cargo publish` ==> hmmmm...it looks like a way for us to create our own
  packages and maybe, later on, put them on a public repository (such as
  crates.io <== analogous to npm)

OK, let's stop for now. Oh, just one more: `cargo search` (!). A quick
example...`cargo search regex`. It returns a few results. If you want to explore
more, run `cargo --list` to see all available commands.

## (ii) package manager

I already said a few bits about it in the previous section: by being able to
interact with the crates.io server, cargo also acts as Rust package manager. You
can search for packages, download them, add them as build dependencies of your
project, possibly specifying the version you want, and so on.

You can also use the same cargo command-line tool to publish packages to the
official repository. It is really simple, just a matter of `cargo login` first,
then figuring out how to update your package ;-)

For me, it looks better than python's pip and comparable to ruby gems and node's
npm, but it is still too early to make any judgements.

## Wrapping up

Okay, so **cargo** looks really simple yet efficient. It reminds me of 'lein'
for clojure and 'sbt' for scala: it seems to have sane defaults so the rust
    programmer probably won't struggle configuring the build system – now, this
    doesn't mean that he won't struggle with the compiler...well, I guess we are
    set up now and can live by ourselves without an IDE, at least for managing
    our future project.

[^1]: see? Also, I'm a learner, so I'll describe the things the way I expect
    them to be. However, my description won't always be 100% correct. So pay
    attention if you intend to use any of this information in production.
