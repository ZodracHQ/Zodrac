import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { type ApiError, createStore, type Loaded, save, type SavedTask, useStore } from "./api.ts";
import { useText } from "./i18n.ts";

/** Runs an action once at a time, and keeps its error for display. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const running = useRef(false);
  async function run(work: () => Promise<unknown>): Promise<boolean> {
    if (running.current) return false;
    running.current = true;
    setBusy(true);
    setError(null);
    try {
      await work();
      return true;
    } catch (reason) {
      setError(reason as ApiError);
      return false;
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return { busy, error, run };
}

export function ErrorLine({ error }: { error: ApiError | null }) {
  const { errorText } = useText();
  return error && <p role="alert" className="error">{errorText(error)}</p>;
}

/** Shows what was loaded, or why it was not. */
export function Show<T>({ from, children }: { from: Loaded<T>; children: (data: T) => ReactNode }) {
  const { t } = useText();
  return (
    <>
      {from.error && (
        <div className="notice">
          <ErrorLine error={from.error} />
          <button type="button" className="button" onClick={from.retry}>{t.retry}</button>
        </div>
      )}
      {from.data !== null ? children(from.data) : !from.error && <p className="quiet center" role="status">{t.loading}…</p>}
    </>
  );
}

export function Dialog({ title, onClose, children, className }: { title: string; onClose: () => void; children: ReactNode; className?: string }) {
  const { t } = useText();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="dialog-body">
        <header>
          <h2>{title}</h2>
          <button type="button" className="icon" aria-label={t.close} onClick={onClose}>✕</button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

/** Stops the page from reloading, which a plain form would do. */
export const onSubmit = (work: () => void) => (event: FormEvent) => {
  event.preventDefault();
  work();
};

export interface MenuItem {
  text: string;
  icon?: ReactNode;
  danger?: boolean;
  run: () => void;
}

export function Menu({ label, trigger, items, className }: { label: string; trigger: ReactNode; items: MenuItem[]; className?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    box.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
    const outside = (event: PointerEvent) => !box.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  return (
    <div
      className={`menu ${className ?? ""}`}
      ref={box}
      onBlur={(event) => event.relatedTarget && !box.current?.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (!open) return;
        if (event.key === "Escape") {
          event.stopPropagation();
          event.preventDefault();
          return close();
        }
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const all = [...box.current!.querySelectorAll<HTMLElement>("[role=menuitem]")];
        all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length]?.focus();
      }}
    >
      <button ref={button} type="button" className="icon" aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {trigger}
      </button>
      {open && (
        <div role="menu" className="menu-items">
          {items.map((item) => (
            <button
              key={item.text}
              type="button"
              role="menuitem"
              tabIndex={-1}
              className={item.danger ? "danger" : undefined}
              onClick={() => {
                close();
                item.run();
              }}
            >
              {item.icon}
              {item.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface Notice {
  text: string;
  undo?: () => Promise<unknown>;
}
const notice = createStore<Notice | null>(null);
export const tell = (text: string, undo?: Notice["undo"]) => notice.set({ text, ...(undo ? { undo } : {}) });
export const undoChange = (saved: SavedTask) => () =>
  save("POST", `/v1/spaces/${saved.task.space_id}/changes/${saved.change}/undo`);

/** One short message at the bottom, with a way back when there is one. */
export function NoticeBar() {
  const { t, errorText } = useText();
  const current = useStore(notice);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!current || held) return;
    const timer = setTimeout(() => notice.set(null), current.undo ? 15_000 : 5_000);
    return () => clearTimeout(timer);
  }, [current, held]);
  return (
    <div className="notice-bar" role="status" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      {current && (
        <div>
          <span>{current.text}</span>
          {current.undo && (
            <button
              type="button"
              onClick={() => {
                setHeld(false);
                current.undo!().then(() => tell(t.undone), (error: ApiError) => tell(errorText(error)));
              }}
            >
              {t.undo}
            </button>
          )}
          <button type="button" aria-label={t.close} onClick={() => { setHeld(false); notice.set(null); }}>✕</button>
        </div>
      )}
    </div>
  );
}
