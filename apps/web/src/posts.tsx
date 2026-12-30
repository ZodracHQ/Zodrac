import { newId } from "@zodrac/core";
import { Archive, ArchiveRestore, CircleCheck, CircleDashed, Ellipsis, Eraser, ListPlus, Lock, MessageCircle, Pencil } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Feed, type Me, type Post, type PostWithContext, save, usePages, useRead } from "./api.ts";
import { useText } from "./i18n.ts";
import { PostText, type Selected, selectedWords } from "./PostText.tsx";
import { go, Link, useAddress } from "./router.tsx";
import { NewTaskDialog, type TaskSource } from "./tasks.tsx";
import { Dialog, ErrorLine, Menu, type MenuItem, onSubmit, Show, tell, useAction } from "./ui.tsx";

/**
 * The capture box. What is typed is kept on this device until it is saved, and
 * a retry sends the same ID, so nothing is lost or saved twice.
 */
export function Capture({ me, replyTo }: { me: Me; replyTo?: string }) {
  const { t } = useText();
  const key = `zodrac.draft.${me.personal_space}.${replyTo ?? "new"}`;
  const [text, setText] = useState(() => localStorage.getItem(key) ?? "");
  const id = useRef(newId());
  const { busy, error, run } = useAction();
  const change = (value: string) => {
    setText(value);
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  };
  const submit = async () => {
    if (!text.trim()) return;
    const body = { id: id.current, text, ...(replyTo ? { reply_to: replyTo } : {}) };
    if (await run(() => save("POST", `/v1/spaces/${me.personal_space}/posts`, body))) {
      id.current = newId();
      change("");
    }
  };
  const label = replyTo ? t.writeReply : t.thoughts;
  return (
    <form className="card capture" onSubmit={onSubmit(submit)}>
      <GrowingText id={replyTo ? "reply" : "capture"} label={label} value={text} onChange={change} onSend={submit} readOnly={busy} />
      <ErrorLine error={error} />
      <div className="row">
        <span className="quiet audience"><Lock size={16} aria-hidden /> {t.onlyMe}</span>
        <button className="button main" disabled={busy || !text.trim()}>{t.save}</button>
      </div>
    </form>
  );
}

function GrowingText(props: { id?: string; label: string; value: string; onChange: (value: string) => void; onSend: () => void; readOnly?: boolean; autoFocus?: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const box = ref.current!;
    box.style.height = "auto";
    box.style.height = `${box.scrollHeight}px`;
  }, [props.value]);
  return (
    <textarea
      ref={ref}
      id={props.id}
      dir="auto"
      rows={props.id === "capture" ? 2 : 1}
      maxLength={50_000}
      aria-label={props.label}
      placeholder={props.label}
      value={props.value}
      readOnly={props.readOnly}
      autoFocus={props.autoFocus}
      onChange={(event) => props.onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          props.onSend();
        }
      }}
    />
  );
}

export function Timeline({ me }: { me: Me }) {
  const { t, dayText } = useText();
  const { searchParams } = useAddress();
  const q = searchParams.get("q");
  const tag = searchParams.get("tag");
  const day = searchParams.get("day");
  const filtered = q ?? tag ?? day;
  return (
    <>
      <h1 className="sr-only">{t.timeline}</h1>
      {filtered ? (
        <div className="filter">
          <span dir="auto">{q ? `“${q}”` : tag ? `#${tag}` : dayText(day!)}</span>
          <Link className="button" href="/">{t.clearFilter}</Link>
        </div>
      ) : (
        <Capture me={me} />
      )}
      <PostList
        path={`/v1/spaces/${me.personal_space}/posts${query({ q, tag, day })}`}
        empty={filtered ? t.nothingFound : t.emptyFeed}
        end={t.upToDate}
      />
    </>
  );
}

function query(values: Record<string, string | null>): string {
  const params = new URLSearchParams(Object.entries(values).filter((entry): entry is [string, string] => Boolean(entry[1])));
  return params.size ? `?${params}` : "";
}

export function ArchivePage({ me }: { me: Me }) {
  const { t } = useText();
  return (
    <>
      <h1>{t.archive}</h1>
      <PostList path={`/v1/spaces/${me.personal_space}/posts?hidden=true`} empty={t.emptyArchive} />
    </>
  );
}

function PostList({ path, empty, end }: { path: string; empty: string; end?: string }) {
  const { t } = useText();
  const feed = usePages<Feed>(path);
  return (
    <Show from={feed}>
      {(pages) => {
        const posts = pages.flatMap((page) => page.posts);
        return (
          <PostTools posts={posts}>
            {posts.map((post) => <PostCard key={post.id} post={post} />)}
            {posts.length === 0 && <p className="quiet center">{empty}</p>}
            {feed.hasMore && <button type="button" className="button center" onClick={feed.more}>{t.more}</button>}
            {!feed.hasMore && posts.length > 0 && end && <p className="quiet center">{end}</p>}
          </PostTools>
        );
      }}
    </Show>
  );
}

/** Watches for selected words in the posts inside it, and offers to make a task from them. */
function PostTools({ posts, children }: { posts: Post[]; children: React.ReactNode }) {
  const { t } = useText();
  const [selected, setSelected] = useState<Selected | null>(null);
  const [source, setSource] = useState<TaskSource | null>(null);
  useEffect(() => {
    const look = () => setSelected(selectedWords());
    document.addEventListener("selectionchange", look);
    return () => document.removeEventListener("selectionchange", look);
  }, []);
  const post = selected && posts.find((p) => p.id === selected.postId);
  return (
    <>
      {children}
      {post?.text && selected && !source && (
        <button
          type="button"
          className="button main selection-tool"
          // Keep the words selected while the button is pressed.
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => setSource(sourceOf(post, selected.start, selected.end))}
        >
          <ListPlus size={18} aria-hidden /> {t.makeTaskFrom}
        </button>
      )}
      {source && (
        <NewTaskDialog
          spaceId={source.space_id}
          source={source}
          onClose={() => {
            getSelection()?.removeAllRanges();
            setSource(null);
          }}
        />
      )}
    </>
  );
}

function sourceOf(post: Post, start: number, end: number): TaskSource {
  return { space_id: post.space_id, post_id: post.id, revision: post.revision, start, end, words: post.text!.slice(start, end) };
}

export function PostCard({ post, open = false }: { post: Post; open?: boolean }) {
  const { t, agoText } = useText();
  const [mode, setMode] = useState<"edit" | "erase" | "task" | null>(null);
  const { error, run } = useAction();
  // A tick shows at once, until the saved version arrives or saving fails.
  const [ticked, setTicked] = useState<{ revision: number; text: string } | null>(null);
  const text = post.text;
  if (text === null) return null;

  const isSaving = ticked?.revision === post.revision;
  const tick = async (changed: string) => {
    if (isSaving) return;
    setTicked({ revision: post.revision, text: changed });
    const body = { text: changed, revision: post.revision };
    if (!(await run(() => save("PATCH", `/v1/posts/${post.id}`, body)))) setTicked(null);
  };

  const hide = (hidden: boolean) =>
    run(async () => {
      const set = (value: boolean) => save("PATCH", `/v1/posts/${post.id}`, { hidden: value });
      await set(hidden);
      tell(hidden ? t.hidden : t.shown, () => set(!hidden));
    });
  const items: MenuItem[] = [
    { text: t.makeTask, icon: <ListPlus size={16} />, run: () => setMode("task") },
    { text: t.edit, icon: <Pencil size={16} />, run: () => setMode("edit") },
    ...(open ? [] : [{ text: t.openPost, icon: <MessageCircle size={16} />, run: () => go(`/post/${post.reply_to ?? post.id}`) }]),
    post.hidden_at
      ? { text: t.show, icon: <ArchiveRestore size={16} />, run: () => void hide(false) }
      : { text: t.hide, icon: <Archive size={16} />, run: () => void hide(true) },
    { text: t.erase, icon: <Eraser size={16} />, danger: true, run: () => setMode("erase") },
  ];

  return (
    <article className="card post" data-post={post.id}>
      <header className="row">
        <Link className="quiet" href={`/post/${post.reply_to ?? post.id}`}>
          <time dateTime={post.created_at} title={new Date(post.created_at).toLocaleString()}>{agoText(post.created_at)}</time>
          {post.edited_at && ` · ${t.edited}`}
        </Link>
        <Menu label={t.options} trigger={<Ellipsis size={18} />} items={items} />
      </header>
      {mode === "edit" ? (
        <EditPost post={post} text={text} onClose={() => setMode(null)} />
      ) : (
        <PostText text={isSaving ? ticked.text : text} onToggle={(changed) => void tick(changed)} />
      )}
      <ErrorLine error={error} />
      {post.records.length > 0 && (
        <ul className="records" aria-label={t.tasks}>
          {post.records.map((record) => (
            <li key={record.id + record.start}>
              <Link href={`/task/${record.id}`} className={record.status === "done" ? "done" : ""}>
                {record.status === "done" ? <CircleCheck size={16} aria-hidden /> : <CircleDashed size={16} aria-hidden />}
                <span dir="auto">{record.title}</span>
                <span className="quiet">{t.status[record.status]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {!open && post.latest_replies && post.latest_replies.length > 0 && (
        <Link className="replies" href={`/post/${post.id}`} aria-label={`${t.replies} ${post.reply_count}`}>
          {post.reply_count > post.latest_replies.length && <span className="quiet">{t.replies} {post.reply_count}</span>}
          {post.latest_replies.map((reply) => (
            <span key={reply.id} className="reply"><b dir="auto">{reply.author_name}</b> <span dir="auto">{reply.text}</span></span>
          ))}
        </Link>
      )}
      {mode === "erase" && <ErasePost post={post} onClose={() => setMode(null)} />}
      {mode === "task" && (
        <NewTaskDialog spaceId={post.space_id} source={sourceOf(post, 0, text.length)} onClose={() => setMode(null)} />
      )}
    </article>
  );
}

function EditPost({ post, text: original, onClose }: { post: Post; text: string; onClose: () => void }) {
  const { t } = useText();
  const [text, setText] = useState(original);
  // The version that was opened, so that a newer one is never overwritten.
  const [revision] = useState(post.revision);
  const { busy, error, run } = useAction();
  const submit = async () => {
    if (!text.trim()) return;
    if (text === original || (await run(() => save("PATCH", `/v1/posts/${post.id}`, { text, revision })))) onClose();
  };
  return (
    <form onSubmit={onSubmit(submit)} className="edit">
      <GrowingText label={t.edit} value={text} onChange={setText} onSend={submit} autoFocus />
      <ErrorLine error={error} />
      <div className="row end">
        <button type="button" className="button" onClick={onClose}>{t.cancel}</button>
        <button className="button main" disabled={busy || !text.trim()}>{t.save}</button>
      </div>
    </form>
  );
}

function ErasePost({ post, onClose }: { post: Post; onClose: () => void }) {
  const { t } = useText();
  const { busy, error, run } = useAction();
  return (
    <Dialog title={t.eraseTitle} onClose={onClose}>
      <p>{t.eraseText}</p>
      <ErrorLine error={error} />
      <div className="row end">
        <button type="button" className="button" onClick={onClose}>{t.cancel}</button>
        <button type="button" className="button danger" disabled={busy} onClick={() => void run(() => save("POST", `/v1/posts/${post.id}/erase`))}>
          {t.erase}
        </button>
      </div>
    </Dialog>
  );
}

export function PostPage({ me, id }: { me: Me; id: string }) {
  const { t, agoText } = useText();
  const loaded = useRead<PostWithContext>(`/v1/posts/${id}`);
  return (
    <Show from={loaded}>
      {(post) => (
        <PostTools posts={[post, ...post.replies]}>
          <h1 className="sr-only">{t.openPost}</h1>
          {post.erased_at ? <p className="card quiet">{t.sourceErased}</p> : <PostCard post={post} open />}
          <h2>{t.replies} <span className="quiet">{post.replies.length}</span></h2>
          {post.replies.map((reply) => <PostCard key={reply.id} post={reply} open />)}
          {!post.erased_at && <Capture key={id} me={me} replyTo={id} />}
          {post.revisions.length > 1 && !post.erased_at && (
            <details className="versions">
              <summary>{t.versions}</summary>
              {post.revisions.slice(0, -1).reverse().map((revision) => (
                <div key={revision.number} className="card">
                  <p className="quiet">{t.version} {revision.number} · {agoText(revision.created_at)}</p>
                  <PostText text={revision.text ?? ""} />
                </div>
              ))}
            </details>
          )}
        </PostTools>
      )}
    </Show>
  );
}
