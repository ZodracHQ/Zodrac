import { Archive, ChevronLeft, ChevronRight, CircleCheck, Ellipsis, House, Library, LogOut, Menu as MenuIcon, Search, Settings, SquarePen, Sun } from "lucide-react";
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { SettingsPage, SignIn, signOut } from "./account.tsx";
import { type ApiError, type Days, type Me, signedOut, type Tags, useRead, useStore } from "./api.ts";
import { useText } from "./i18n.ts";
import { ArchivePage, PostPage, Timeline } from "./posts.tsx";
import { go, Link, useAddress } from "./router.tsx";
import "./style.css";
import { TaskPage, TasksPage, TodayPage } from "./tasks.tsx";
import { Dialog, Menu, NoticeBar, Show, tell } from "./ui.tsx";

function App() {
  const isOut = useStore(signedOut);
  if (isOut) return <SignIn onSignedIn={() => signedOut.set(false)} />;
  return <Home />;
}

function Home() {
  const me = useRead<Me>("/v1/me");
  return <Show from={me}>{(person) => <Shell me={person} />}</Show>;
}

function Shell({ me }: { me: Me }) {
  const { t } = useText();
  const address = useAddress();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [address.href]);
  const [, page, id] = address.pathname.split("/");
  return (
    <div className="shell">
      <header className="top">
        <button type="button" className="icon" aria-label={t.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><MenuIcon size={22} /></button>
        <House size={20} aria-hidden /> <b>{t.home}</b>
      </header>
      <aside><Sidebar me={me} page={page ?? ""} /></aside>
      {menuOpen && (
        <Dialog title={t.menu} className="drawer" onClose={() => setMenuOpen(false)}><Sidebar me={me} page={page ?? ""} /></Dialog>
      )}
      <main>
        {page === "" ? <Timeline me={me} />
        : page === "post" && id ? <PostPage key={id} me={me} id={id} />
        : page === "today" ? <TodayPage />
        : page === "tasks" ? <TasksPage me={me} />
        : page === "task" && id ? <TaskPage key={id} id={id} />
        : page === "archive" ? <ArchivePage me={me} />
        : page === "settings" ? <SettingsPage me={me} />
        : <p className="quiet center">{t.errors.not_found}</p>}
      </main>
    </div>
  );
}

function Sidebar({ me, page }: { me: Me; page: string }) {
  const { t, errorText } = useText();
  const { searchParams } = useAddress();
  const tags = useRead<Tags>(`/v1/spaces/${me.personal_space}/tags`);
  const pages = [
    { to: "/", name: "", text: t.timeline, Icon: Library },
    { to: "/today", name: "today", text: t.today, Icon: Sun },
    { to: "/tasks", name: "tasks", text: t.tasks, Icon: CircleCheck },
    { to: "/archive", name: "archive", text: t.archive, Icon: Archive },
  ];
  const write = () => {
    go("/");
    // The capture box appears with the page, after this click.
    setTimeout(() => document.getElementById("capture")?.focus(), 50);
  };
  return (
    <div className="sidebar">
      <div className="row side-title">
        <span><House size={20} aria-hidden /> <b>{t.home}</b></span>
        <button type="button" className="icon boxed" aria-label={t.newPost} title={t.newPost} onClick={write}><SquarePen size={18} /></button>
      </div>
      <nav className="pages" aria-label={t.menu}>
        {pages.map(({ to, name, text, Icon }) => (
          <Link key={to} href={to} title={text} aria-label={text} aria-current={page === name ? "page" : undefined}>
            <Icon size={18} aria-hidden /> {page === name && <span>{text}</span>}
          </Link>
        ))}
      </nav>
      <SearchBox key={searchParams.get("q")} />
      <Calendar me={me} />
      {tags.data && tags.data.length > 0 && (
        <nav className="tags" aria-label={t.tags}>
          <h2>{t.tags}</h2>
          {tags.data.map(({ tag, count }) => (
            <Link key={tag} href={`/?tag=${encodeURIComponent(tag)}`} aria-current={searchParams.get("tag") === tag ? "page" : undefined}>
              <span aria-hidden>#</span> <span dir="auto">{tag}</span> <span className="count">{count}</span>
            </Link>
          ))}
        </nav>
      )}
      <div className="row side-end">
        <span className="person"><span className="avatar" aria-hidden>{[...me.name][0]?.toUpperCase()}</span> <span dir="auto">{me.name}</span></span>
        <Menu
          className="up"
          label={t.account}
          trigger={<Ellipsis size={18} />}
          items={[
            { text: t.settings, icon: <Settings size={16} />, run: () => go("/settings") },
            { text: t.signOut, icon: <LogOut size={16} />, run: () => void signOut().catch((error: ApiError) => tell(errorText(error))) },
          ]}
        />
      </div>
    </div>
  );
}

function SearchBox() {
  const { t } = useText();
  const q = useAddress().searchParams.get("q") ?? "";
  return (
    <form
      role="search"
      className="search"
      onSubmit={(event) => {
        event.preventDefault();
        const words = String(new FormData(event.currentTarget).get("q")).trim();
        go(words ? `/?q=${encodeURIComponent(words)}` : "/");
      }}
    >
      <Search size={16} aria-hidden />
      <input type="search" name="q" dir="auto" maxLength={200} aria-label={t.search} placeholder={t.search} defaultValue={q} />
    </form>
  );
}

function Calendar({ me }: { me: Me }) {
  const { t, locale, dayText } = useText();
  const chosen = useAddress().searchParams.get("day");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: me.settings.time_zone }).format(new Date());
  const [month, setMonth] = useState((chosen ?? today).slice(0, 7));
  const days = useRead<Days>(`/v1/spaces/${me.personal_space}/days?month=${month}`);
  const [year, number] = month.split("-").map(Number) as [number, number];
  const first = new Date(Date.UTC(year, number - 1, 1));
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const text = (options: Intl.DateTimeFormatOptions, date: Date) => new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(date);
  const move = (step: number) => setMonth(new Date(Date.UTC(year, number - 1 + step, 1)).toISOString().slice(0, 7));
  return (
    <section className="calendar">
      <div className="row">
        <h2 aria-live="polite">{text({ month: "long", year: "numeric" }, first)}</h2>
        <span>
          <button type="button" className="icon" aria-label={t.previousMonth} onClick={() => move(-1)}><ChevronLeft size={16} className="turns" /></button>
          <button type="button" className="icon" aria-label={t.nextMonth} onClick={() => move(1)}><ChevronRight size={16} className="turns" /></button>
        </span>
      </div>
      <div className="days">
        {/* 1 February 2026 was a Sunday. */}
        {[1, 2, 3, 4, 5, 6, 7].map((n) => <span key={n} className="weekday" aria-hidden>{text({ weekday: "narrow" }, new Date(Date.UTC(2026, 1, n)))}</span>)}
        {Array.from({ length }, (_, i) => {
          const day = `${month}-${String(i + 1).padStart(2, "0")}`;
          const count = days.data?.find((d) => d.day === day)?.count ?? 0;
          const place = i === 0 ? { gridColumnStart: first.getUTCDay() + 1 } : undefined;
          const now = day === today ? "today" : "";
          return count > 0 ? (
            <Link
              key={day}
              href={`/?day=${day}`}
              style={place}
              className={`${now} ${count > 3 ? "many" : "some"}`}
              aria-label={`${dayText(day)}, ${t.postsOn}: ${count}`}
              aria-current={day === chosen ? "date" : undefined}
            >{i + 1}</Link>
          ) : <span key={day} style={place} className={now}>{i + 1}</span>;
        })}
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <NoticeBar />
  </StrictMode>,
);
