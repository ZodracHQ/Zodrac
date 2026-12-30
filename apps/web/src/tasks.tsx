import { newId } from "@zodrac/core";
import { useRef, useState } from "react";
import { type Me, type PostWithContext, save, type SavedTask, type Task, type TaskList, type TaskWithContext, type Today, usePages, useRead } from "./api.ts";
import { useText } from "./i18n.ts";
import { Link, useAddress } from "./router.tsx";
import { Dialog, ErrorLine, onSubmit, Show, tell, undoChange, useAction } from "./ui.tsx";

export interface TaskSource {
  space_id: string;
  post_id: string;
  revision: number;
  start: number;
  end: number;
  words: string;
}

const isClosed = (task: Task) => task.status === "done" || task.status === "let_go";

/** Every way a person can move a task on, each with its message and a way back. */
function useTaskActions(task: Task) {
  const { t } = useText();
  const action = useAction();
  const after = (message: string, path: string, method: "POST" | "PATCH", body: object) =>
    void action.run(async () => {
      const saved = await save<SavedTask>(method, `/v1/tasks/${task.id}${path}`, body);
      tell(message, undoChange(saved));
    });
  return {
    ...action,
    setDone: (done: boolean) => after(done ? t.done : t.reopened, "", "PATCH", { status: done ? "done" : "open" }),
    waitUntil: (day: string) => after(t.saved, "", "PATCH", { status: "waiting", check_in_on: day }),
    today: () => after(t.movedToday, "/answer", "POST", { answer: "today" }),
    later: () => after(t.later, "/answer", "POST", { answer: "not_now" }),
    letGo: () => after(t.letGo, "/answer", "POST", { answer: "let_go" }),
  };
}

/** When a live task comes back, or that it is ready now. */
function useReturnText() {
  const { t, dayText } = useText();
  const today = new Intl.DateTimeFormat("en-CA").format(new Date());
  return (task: Task) => (task.review_on! <= today ? t.ready : `${t.comesBack} ${dayText(task.review_on!)}`);
}

function TaskRow({ task, note, answers = false }: { task: Task; note?: string; answers?: boolean }) {
  const { t, dayText } = useText();
  const returnText = useReturnText();
  const actions = useTaskActions(task);
  const when =
    note ??
    (isClosed(task) ? t.status[task.status]
    : task.due_on ? `${t.due} ${dayText(task.due_on)}`
    : task.do_on ? `${t.planned} ${dayText(task.do_on)}`
    : returnText(task));
  return (
    <li className="task">
      <input
        type="checkbox"
        className="round"
        aria-label={`${t.markDone}: ${task.title}`}
        checked={task.status === "done"}
        disabled={actions.busy}
        onChange={(event) => actions.setDone(event.target.checked)}
      />
      <div>
        <Link href={`/task/${task.id}`} dir="auto" className={task.status === "done" ? "done" : ""}>{task.title}</Link>
        {task.first_step && !isClosed(task) && <p className="quiet"><bdi>{task.first_step}</bdi></p>}
        <ErrorLine error={actions.error} />
      </div>
      <span className="quiet when">{when}</span>
      {answers && (
        <div className="answers" role="group" aria-label={task.title}>
          <button type="button" className="button" disabled={actions.busy} onClick={actions.today}>{t.answerToday}</button>
          <button type="button" className="button" disabled={actions.busy} onClick={actions.later}>{t.answerLater}</button>
          <button type="button" className="button" disabled={actions.busy} onClick={actions.letGo}>{t.answerLetGo}</button>
        </div>
      )}
    </li>
  );
}

export function TodayPage() {
  const { t } = useText();
  const loaded = useRead<Today>("/v1/today");
  return (
    <>
      <h1>{t.today}</h1>
      <Show from={loaded}>
        {(page) => {
          // The first promise is already in the card at the top.
          const promised = page.commitments.filter(({ task }) => task.id !== page.now?.task.id);
          return (
          <>
            {page.now ? <NowCard item={page.now} /> : <p className="card quiet">{t.nothingNow}</p>}
            {promised.length > 0 && (
              <section>
                <h2>{t.promised}</h2>
                <ul className="tasks">
                  {promised.map(({ task, reason }) => <TaskRow key={task.id} task={task} note={t.reasons[reason]} />)}
                </ul>
              </section>
            )}
            {page.returning.length > 0 && (
              <section>
                <h2>{t.cameBack}</h2>
                <p className="quiet">{t.cameBackNote}</p>
                <ul className="tasks">
                  {page.returning.map(({ task }) => <TaskRow key={task.id} task={task} note="" answers />)}
                </ul>
              </section>
            )}
            <p className="quiet">
              <Link href="/tasks">
                {t.undated}: {page.undated.count}
                {page.waiting_turn > 0 && ` · ${t.waitingTurn}: ${page.waiting_turn}`}
                {page.undated.oldest_days !== null && ` · ${t.oldest}: ${page.undated.oldest_days}`}
              </Link>
            </p>
          </>
          );
        }}
      </Show>
    </>
  );
}

function NowCard({ item: { task, reason } }: { item: NonNullable<Today["now"]> }) {
  const { t } = useText();
  const actions = useTaskActions(task);
  return (
    <section className="card now" aria-labelledby="now">
      <p className="quiet" id="now">{t.now}</p>
      <h2><Link href={`/task/${task.id}`} dir="auto">{task.title}</Link></h2>
      {task.first_step && <p>{t.firstStep}: <b><bdi>{task.first_step}</bdi></b></p>}
      <p className="quiet">{t.reasons[reason]}</p>
      <ErrorLine error={actions.error} />
      <div className="row">
        <button type="button" className="button main" disabled={actions.busy} onClick={() => actions.setDone(true)}>{t.markDone}</button>
        <button type="button" className="button" disabled={actions.busy} onClick={actions.later}>{t.answerLater}</button>
      </div>
    </section>
  );
}

const STATUSES = ["live", "open", "waiting", "resting", "done", "let_go"] as const;

export function TasksPage({ me }: { me: Me }) {
  const { t } = useText();
  const asked = useAddress().searchParams.get("status");
  const status = STATUSES.find((s) => s === asked) ?? "live";
  const list = usePages<TaskList>(`/v1/spaces/${me.personal_space}/tasks?status=${status}`);
  return (
    <>
      <h1>{t.tasks}</h1>
      <QuickTask spaceId={me.personal_space} label={t.addTask} />
      <Show from={list}>
        {(pages) => {
          const { counts } = pages[0]!;
          const tasks = pages.flatMap((page) => page.tasks);
          return (
            <>
              <nav className="tabs" aria-label={t.tasks}>
                {STATUSES.map((s) => (
                  <Link key={s} href={s === "live" ? "/tasks" : `/tasks?status=${s}`} aria-current={s === status ? "page" : undefined}>
                    {t.status[s]} <span>{s === "live" ? counts.open + counts.waiting + counts.resting : counts[s]}</span>
                  </Link>
                ))}
              </nav>
              {tasks.length === 0 ? <p className="quiet center">{t.noTasks}</p> : (
                <ul className="tasks">{tasks.map((task) => <TaskRow key={task.id} task={task} />)}</ul>
              )}
              {list.hasMore && <button type="button" className="button center" onClick={list.more}>{t.more}</button>}
            </>
          );
        }}
      </Show>
    </>
  );
}

function QuickTask({ spaceId, parentId, label }: { spaceId: string; parentId?: string; label: string }) {
  const { t } = useText();
  const [title, setTitle] = useState("");
  const id = useRef(newId());
  const { busy, error, run } = useAction();
  const submit = async () => {
    if (!title.trim()) return;
    const body = { id: id.current, title: title.trim(), ...(parentId ? { parent_id: parentId } : {}) };
    if (await run(() => save("POST", `/v1/spaces/${spaceId}/tasks`, body))) {
      id.current = newId();
      setTitle("");
    }
  };
  return (
    <form className="quick" onSubmit={onSubmit(submit)}>
      <div className="row">
        <input dir="auto" aria-label={label} placeholder={label} maxLength={500} value={title} readOnly={busy} onChange={(event) => setTitle(event.target.value)} />
        <button className="button main" disabled={busy || !title.trim()}>{t.add}</button>
      </div>
      <ErrorLine error={error} />
    </form>
  );
}

/** Without the marks of a list, a heading or bold text. */
const plainTitle = (words: string) =>
  words.trim().split("\n")[0]!.replace(/^\s*[-*] (\[[ xX]\] )?/, "").replaceAll("**", "").replace(/\s+/g, " ").trim().slice(0, 500);

export function NewTaskDialog({ spaceId, source, onClose }: { spaceId: string; source: TaskSource; onClose: () => void }) {
  const { t } = useText();
  const [id] = useState(() => newId());
  const [title, setTitle] = useState(plainTitle(source.words));
  const [firstStep, setFirstStep] = useState("");
  const [doOn, setDoOn] = useState("");
  const [dueOn, setDueOn] = useState("");
  const { busy, error, run } = useAction();
  const submit = async () => {
    const { space_id: _, ...from } = source;
    const made = await run(() =>
      save("POST", `/v1/spaces/${spaceId}/tasks`, {
        id,
        title: title.trim(),
        source: from,
        first_step: firstStep.trim() || null,
        do_on: doOn || null,
        due_on: dueOn || null,
      }),
    );
    if (made) {
      tell(t.taskMade);
      onClose();
    }
  };
  return (
    <Dialog title={t.makeTask} onClose={onClose}>
      <form onSubmit={onSubmit(submit)} className="fields">
        <blockquote dir="auto" aria-label={t.fromWords}>{source.words}</blockquote>
        <label>{t.title}<input dir="auto" required maxLength={500} autoFocus value={title} onChange={(event) => setTitle(event.target.value)} /></label>
        <label>{t.firstStep}<input dir="auto" maxLength={500} placeholder={t.firstStepHint} value={firstStep} onChange={(event) => setFirstStep(event.target.value)} /></label>
        <div className="pair">
          <label>{t.doOn}<input type="date" value={doOn} onChange={(event) => setDoOn(event.target.value)} /></label>
          <label>{t.dueOn}<input type="date" value={dueOn} onChange={(event) => setDueOn(event.target.value)} /></label>
        </div>
        <p className="quiet">{t.noDateNote}</p>
        <ErrorLine error={error} />
        <div className="row end">
          <button type="button" className="button" onClick={onClose}>{t.cancel}</button>
          <button className="button main" disabled={busy || !title.trim()}>{t.makeTask}</button>
        </div>
      </form>
    </Dialog>
  );
}

export function TaskPage({ id }: { id: string }) {
  const { t } = useText();
  const loaded = useRead<TaskWithContext>(`/v1/tasks/${id}`);
  return (
    <Show from={loaded}>
      {(task) => (
        <>
          <h1><bdi>{task.title}</bdi></h1>
          {task.parent_id && <p><Link href={`/task/${task.parent_id}`}>{t.partOf}</Link></p>}
          <TaskActions key={`actions${task.version}`} task={task} />
          {/* A new version starts the form again with the saved values. */}
          <TaskForm key={task.version} task={task} />
          {task.sources.map((source) => (
            <section key={`${source.post_id}${source.start}`}>
              <h2>{t.source}</h2>
              {source.erased_at ? <p className="quiet">{t.sourceErased}</p> : <SourceWords source={source} />}
            </section>
          ))}
          <section>
            <h2>{t.subtasks}</h2>
            {task.subtasks.length > 0 && <ul className="tasks">{task.subtasks.map((sub) => <TaskRow key={sub.id} task={sub} />)}</ul>}
            <QuickTask key={id} spaceId={task.space_id} parentId={id} label={t.addSubtask} />
          </section>
        </>
      )}
    </Show>
  );
}

function TaskActions({ task }: { task: Task }) {
  const { t } = useText();
  const returnText = useReturnText();
  const actions = useTaskActions(task);
  const [waiting, setWaiting] = useState(false);
  const [day, setDay] = useState("");
  const state = `${t.status[task.status]}${task.review_on ? ` · ${returnText(task)}` : ""}`;
  return (
    <div className="card">
      <p className="quiet">{state}</p>
      <div className="row wrap">
        {isClosed(task) ? (
          <button type="button" className="button main" disabled={actions.busy} onClick={() => actions.setDone(false)}>{t.reopen}</button>
        ) : (
          <>
            <button type="button" className="button main" disabled={actions.busy} onClick={() => actions.setDone(true)}>{t.markDone}</button>
            <button type="button" className="button" disabled={actions.busy} onClick={actions.today}>{t.answerToday}</button>
            <button type="button" className="button" disabled={actions.busy} onClick={actions.later}>{t.answerLater}</button>
            <button type="button" className="button" aria-expanded={waiting} onClick={() => setWaiting(!waiting)}>{t.waitFor}</button>
            <button type="button" className="button" disabled={actions.busy} onClick={actions.letGo}>{t.answerLetGo}</button>
          </>
        )}
      </div>
      {waiting && (
        <form className="fields inline" onSubmit={onSubmit(() => actions.waitUntil(day))}>
          <label>{t.checkIn}<input type="date" required value={day} onChange={(event) => setDay(event.target.value)} /></label>
          <button className="button main" disabled={actions.busy || !day}>{t.save}</button>
        </form>
      )}
      <ErrorLine error={actions.error} />
    </div>
  );
}

function TaskForm({ task }: { task: Task }) {
  const { t } = useText();
  const [form, setForm] = useState({
    title: task.title,
    first_step: task.first_step ?? "",
    details: task.details ?? "",
    do_on: task.do_on ?? "",
    due_on: task.due_on ?? "",
    importance: task.importance,
  });
  const { busy, error, run } = useAction();
  const set = (field: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm({ ...form, [field]: field === "importance" ? Number(event.target.value) : event.target.value });
  const submit = () =>
    void run(async () => {
      const saved = await save<SavedTask>("PATCH", `/v1/tasks/${task.id}`, {
        version: task.version,
        title: form.title.trim(),
        first_step: form.first_step.trim() || null,
        details: form.details.trim() ? form.details : null,
        do_on: form.do_on || null,
        due_on: form.due_on || null,
        importance: form.importance,
      });
      tell(t.saved, undoChange(saved));
    });
  return (
    <form className="card fields" onSubmit={onSubmit(submit)}>
      <label>{t.title}<input dir="auto" required maxLength={500} value={form.title} onChange={set("title")} /></label>
      <label>{t.firstStep}<input dir="auto" maxLength={500} placeholder={t.firstStepHint} value={form.first_step} onChange={set("first_step")} /></label>
      <div className="pair">
        <label>{t.doOn}<input type="date" value={form.do_on} onChange={set("do_on")} /></label>
        <label>{t.dueOn}<input type="date" value={form.due_on} onChange={set("due_on")} /></label>
      </div>
      {!form.do_on && !form.due_on && <p className="quiet">{t.noDateNote}</p>}
      <label>{t.importance}
        <select value={form.importance} onChange={set("importance")}>
          {t.levels.map((level, value) => <option key={level} value={value}>{level}</option>)}
        </select>
      </label>
      <label>{t.details}<textarea dir="auto" rows={3} maxLength={50_000} value={form.details} onChange={set("details")} /></label>
      <ErrorLine error={error} />
      <div className="row end"><button className="button main" disabled={busy || !form.title.trim()}>{t.save}</button></div>
    </form>
  );
}

/** The words a task came from, marked inside the version of the post they were chosen in. */
function SourceWords({ source }: { source: TaskWithContext["sources"][number] }) {
  const { t } = useText();
  const loaded = useRead<PostWithContext>(`/v1/posts/${source.post_id}`);
  return (
    <Show from={loaded}>
      {(post) => {
        const text = post.revisions.find((revision) => revision.number === source.revision)?.text ?? "";
        return (
          <>
            <blockquote dir="auto">
              {text.slice(0, source.start)}<mark>{text.slice(source.start, source.end)}</mark>{text.slice(source.end)}
            </blockquote>
            <Link href={`/post/${post.reply_to ?? post.id}`}>{t.openPost}</Link>
          </>
        );
      }}
    </Show>
  );
}
