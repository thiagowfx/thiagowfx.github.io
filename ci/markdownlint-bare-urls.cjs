const bareUrl =
  /^https?:\/\/[a-z\d.-]+\.[a-z\d-]+(?::\d+)?(?:[/?#][\w./~:%?=&@+#,-]*)?$/i;

function* autolinks(tokens) {
  for (const token of tokens) {
    if (token.type === "autolink") {
      yield token;
    } else if (token.type !== "link" && token.type !== "image") {
      yield* autolinks(token.children);
    }
  }
}

module.exports = {
  names: ["bare-http-urls"],
  description: "Use bare HTTP and HTTPS URLs in prose",
  tags: ["links"],
  parser: "micromark",
  function: (params, onError) => {
    for (const { text, startLine, startColumn, endColumn } of autolinks(
      params.parsers.micromark.tokens,
    )) {
      const url = text.slice(1, -1);
      const line = params.lines[startLine - 1];
      const before = line.slice(0, startColumn - 1);
      const after = line.slice(endColumn - 1);
      // Keep brackets when linkification can change the URL boundary.
      if (
        !bareUrl.test(url) ||
        /[.,:!?]$/.test(url) ||
        (before && !/[\s(]$/.test(before)) ||
        !/^[.,:)!?]*(?:\s|$)/.test(after)
      ) {
        continue;
      }

      onError({
        lineNumber: startLine,
        fixInfo: {
          editColumn: startColumn,
          deleteCount: text.length,
          insertText: url,
        },
      });
    }
  },
};
