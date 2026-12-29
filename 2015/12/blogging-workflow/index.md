---
title: "blogging workflow"
url: https://perrotta.dev/2015/12/blogging-workflow/
last_updated: 2026-11-30
---


Today I'm gonna talk about how this blog is deployed/configured and what have
motivated me to do so the way I did it.

## Static blogging

**Static blogging**. Period. My last experience was with
[Wordpress](https://wordpress.org), and after 1 or 2 years with it[^1] I
realized how bloated, sluggish and vulnerable[^2] it is, at least for a simple
thing such as a personal blog; I can see use cases for other applications, but
please, not for *professional* or *personal* blogging.

Okay, but we have so many [static site generators](https://www.staticgen.com)
out there. You can be sick if you try all of them. However, truth be told,
[Jekyll](https://www.staticgen.com/jekyll) is the de-facto standard thing used
in the wildest places of the web, so if you don't know what to do, it might be a
good starting choice. I used it in the past but I'm not a big fan of Ruby so it
didn't excite me[^3].

[Octopress](http://octopress.org) is also a decent choice and tends to look more
like a blog than Jekyll – it is constructed on the top of Jekyll, though –, but
after my experience with Wordpress, I realized that I wanted something even more
simpler than Octopress.

Then I stumbled upon [cryogen](http://cryogenweb.org). First things first: for
some reason I love [Clojure](http://clojure.org/) or, at least, the aura that it
creates around me. The probable reason for that is that I (also) love functional
programming languages. I have spent some of my time, in the past, studying them
and, in particular, Emacs was my standard text editor for about 2 years, and it
is mostly configured with Emacs Lisp which is a dialect of Lisp, the same way as
Clojure. Then, cryogen is simple: it manages and presents posts in a polished
and get-out-of-my-way style, and has support for tags and pages, which is enough
for me.

## Workflow

That said, what do you do after choosing your static site (blog) generator? Ah yes, you read its [documentation](http://cryogenweb.org/docs/home.html). If the documentation is too long and not much straightforward, then [something is probably wrong](https://www.goodreads.com/book/show/840.The_Design_of_Everyday_Things?from_search=true&search_version=service)[^4].

Whenever I want to publish a new post, first I create a file within a
Dropbox directory, named as
`YYYY-MM-DD-title-of-the-post.md`. Then I just start typing text. It is really
easy, see the figure below.

![Static blogging workflow](static-blogging.webp)

After that, I use a small `commit.bash` script I created:

```bash
#!/bin/bash

# Always put a trailing slash in directory names.
SRC="local/"
SRC_FULL="${SRC}/resources/public/blog/"
DEST="github/"

# Locally update blog resources.
blog_copy() {
    pushd .
    cd "${SRC}"
    git add -A .
    git commit -m "update $(date "+%Y-%m-%d %H:%M:%S")"
    popd
    rsync -av "${SRC_FULL}" "${DEST}"
}

# Locally deploy the blog.
local_deploy() {
    pushd .
    cd "${SRC}"
    lein ring server-headless
    popd
}

# Remotely deploy the blog.
remote_deploy() {
    pushd .
    cd "${DEST}"
    git add -A .
    git commit -m "update $(date "+%Y-%m-%d %H:%M:%S")"
    git push origin gh-pages:gh-pages
    popd
}

usage() {
    echo "usage: $0 [-l | -s]" 1>&2; exit 1;
}

while getopts "ls" opt; do
    case "${opt}" in
        l)
            blog_copy
            local_deploy
            ;;
        s)
            blog_copy
            remote_deploy
            ;;
        *)
            usage
            ;;
    esac
done
```

It is really simple, I either do a `commit.bash -l` to preview the blog locally,
or a `commit.bash -s` to sync it to the cloud so you can read it.

[^1]: my previous WordPress blog was private at the time of this post.

[^2]: shame on you, [PHP](http://php.net).

[^3]: to be honest, you don't need to have knowledge of
    [Ruby](https://www.ruby-lang.org/en/) to use it. You just have to know
    [Markdown](https://daringfireball.net/projects/markdown/) and be slightly
    comfortable with the command line.

[^4]: excellent book! If you create software or products in general, then you
    should be aware of it; it would make you a less [horrible person](https://www.youtube.com/watch?v=Yy3dIicSI_0).

