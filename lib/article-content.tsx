import type { ReactNode } from "react";

type Block =
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "paragraph"; text: string };

function parseArticleBody(body: string): Block[] {
  return body
    .split(/\n\s*\n/g)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith("## ")) {
        return { type: "heading", text: block.slice(3).trim() };
      }
      if (block.startsWith("> ")) {
        return { type: "quote", text: block.slice(2).trim() };
      }
      return { type: "paragraph", text: block };
    });
}

function withLineBreaks(text: string): ReactNode[] {
  return text.split("\n").flatMap((line, index, lines) =>
    index === lines.length - 1 ? [line] : [line, <br key={`br-${index}`} />],
  );
}

export function ArticleContent({ body }: { body: string }) {
  return parseArticleBody(body).map((block, index) => {
    if (block.type === "heading") {
      return <h2 key={index}>{block.text}</h2>;
    }
    if (block.type === "quote") {
      return <blockquote className="article-book-quote" key={index}>{withLineBreaks(block.text)}</blockquote>;
    }
    return <p key={index}>{withLineBreaks(block.text)}</p>;
  });
}
