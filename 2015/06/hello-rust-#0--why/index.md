---
title: "Hello, Rust! #0 -- why??"
url: https://perrotta.dev/2015/06/hello-rust-%230--why/
last_updated: 2026-11-29
---


During the last year I learned several programming languages; most of them just
for the sake of learning, with no specific purposes at all. I like to learn how
    programming languages work behind the scenes and what different
    (programming) paradigms are available today.

I should say that some of these languages are, today, completely buried into
some distant place in my brain; I barely remember how to declare a simple vector
with them – I mean, remembering out-of-the-box, without consulting external
sources and references. This is usually a bad aspect regarding the human
learning process and it tends to discourage further (future) learning and
inspection. However, if I needed to work in any of these languages today, a few
days would be probably more than enough to make me remember the fundamental
aspects of those languages so I could start a new project with them.

So what? Here is the thing: I learned those languages with several (different)
methods of learning: books, videos, reading other people code, etc. I'm still
trying to optimize the way of learning those things[^1], but anyway I will try
it yet again, this time with **Rust**.

## Really?

I don't know. I tend to start those things but they can disappear without any
trace. Other times they really succeed and become a stable series of posts. The
last one was about [FreeBSD]({{< ref "2014-07-20-here-be-dragons-freebsd-overview-part-i" >}}).

Anyway, right now I'm kinda busy with college assignments and tests, so I'm not
gonna post about Rust on a regular basis. This post is really just a teaser.
However, if everything work according to my plans, then I will begin the third
series ("challenge") of this blog probably on the next month, and it will be
about Rust. Period.

I define a "series" to be a success if I write **at least** 5 posts about it.
The purpose is not to become an expert in the subject, but just to make it
familiar and acquire a general know-how about it.

So, that said (consider those paragraphs a small disclaimer) – comments or
private messages motivating me to begin this are very welcome.

## C'mon, rust

OK, I don't like a post to be completely useless, so I will install and learn
how to compile Rust, plus write a hello world on it. Sounds fair?

I use Arch Linux, so I will use falconindy's `asp`[^2] to pull the Rust PKGBUILD
so I can build/compile it manually.

```shell
$ ASPROOT="$HOME/.asp" asp export rust
```

```shell
$ cd "$HOME/.asp/rust" && makepkg -si
```

You should really read the `PKGBUILD` instead of simply `makepkg`'ing it.

Oh, the Hello World now, right?

```rust
fn main() {
    println!("Hello World")
}
```

Save this to a hello.rust file. Then, it feels like java/scala (well, it remembers me of javac and scalac...):

```shell
rustc hello.rust && ./hello
```

Curiously enough,

```shell
file hello.rust
```

yields

```text
hello.rust: C source, ASCII text
```

All right. See you later on (I hope). But it won't be soon.

[^1]: Hint: **practice** is still our best friend.

[^2]: https://github.com/falconindy/asp

