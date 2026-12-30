import { Fragment, type ReactNode } from "react";
import { Link } from "./router.tsx";

/**
 * Draws the text of a post: tags, links, bold, code, lists and checklists.
 *
 * Every piece of visible text remembers its position in the original, in
 * `data-at`. That is how selected words become the exact source of a task.
 */
export function PostText({ text, onToggle }: { text: string; onToggle?: ((text: string) => void) | undefined }) {
  let at = 0;
  const lines = text.split("\n").map((line, key) => {
    const start = at;
    at += line.length + 1;
    const item = /^(\s*[-*] )(?:\[([ xX])\] )?/.exec(line);
    if (!item) return <p key={key} dir="auto">{line ? inline(line, start) : <br />}</p>;

    const body = inline(line.slice(item[0].length), start + item[0].length);
    const mark = item[2];
    if (mark === undefined) return <p key={key} dir="auto" className="bullet">{body}</p>;
    const done = mark !== " ";
    const markAt = start + item[1]!.length + 1;
    return (
      <label key={key} dir="auto" className={`check ${done ? "done" : ""}`}>
        <input
          type="checkbox"
          checked={done}
          disabled={!onToggle}
          onChange={() => onToggle?.(text.slice(0, markAt) + (done ? " " : "x") + text.slice(markAt + 1))}
        />
        <span>{body}</span>
      </label>
    );
  });
  return <div className="post-text">{lines}</div>;
}

// The tag rule matches tagsIn() in packages/core.
const PARTS =
  /\*\*([^*\n]+)\*\*|`([^`\n]+)`|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>]*[^\s<>.,;:!?)\]}'"،؛؟»])|(?<=^|[\s(])(#[\p{L}\p{M}\p{N}_/-]+)/gu;

function inline(line: string, start: number): ReactNode {
  const pieces: ReactNode[] = [];
  const plain = (from: number, to: number) => <span key={from} data-at={start + from}>{line.slice(from, to)}</span>;
  let last = 0;
  for (const match of line.matchAll(PARTS)) {
    const from = match.index;
    const [whole, bold, code, label, target, url, tag] = match;
    if (from > last) pieces.push(plain(last, from));
    last = from + whole.length;
    const inside =
      bold !== undefined ? <strong>{plain(from + 2, last - 2)}</strong>
      : code !== undefined ? <code>{plain(from + 1, last - 1)}</code>
      : tag !== undefined ? <Link className="tag" href={`/?tag=${encodeURIComponent(tag.slice(1))}`}>{plain(from, last)}</Link>
      : (
        <a href={target ?? url} target="_blank" rel="noreferrer">
          {label !== undefined ? plain(from + 1, from + 1 + label.length) : plain(from, last)}
        </a>
      );
    pieces.push(<Fragment key={`p${from}`}>{inside}</Fragment>);
  }
  if (last < line.length) pieces.push(plain(last, line.length));
  return pieces;
}

export interface Selected {
  postId: string;
  start: number;
  end: number;
}

/** The part of a post that is selected on screen, as positions in its text. */
export function selectedWords(): Selected | null {
  const selection = getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  const near = range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement;
  const post = near?.closest<HTMLElement>("[data-post]");
  if (!post) return null;
  let start = -1;
  let end = -1;
  for (const piece of document.querySelectorAll<HTMLElement>("[data-at]")) {
    const node = piece.firstChild;
    if (!node || !range.intersectsNode(node)) continue;
    // A selection that runs into another post has no single source.
    if (!post.contains(piece)) return null;
    const from = node === range.startContainer ? range.startOffset : 0;
    const to = node === range.endContainer ? range.endOffset : node.textContent!.length;
    if (from >= to) continue;
    const at = Number(piece.dataset.at);
    if (start < 0) start = at + from;
    end = at + to;
  }
  return start < 0 ? null : { postId: post.dataset.post!, start, end };
}
