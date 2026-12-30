import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
// Types only. The server's code never reaches the browser.
import type { readDays, readFeed, readPostWithContext, readTags } from "../../server/src/posts.ts";
import type { readMe } from "../../server/src/settings.ts";
import type { editTask, readTasks, readTaskWithContext } from "../../server/src/tasks.ts";
import type { readToday } from "../../server/src/today.ts";

/** A value after its trip through JSON, where dates become text. */
type Json<T> = T extends Date ? string : T extends object ? { [K in keyof T]: Json<T[K]> } : T;
type Answer<F extends (...args: never[]) => Promise<unknown>> = Json<Awaited<ReturnType<F>>>;

export type Me = Answer<typeof readMe>;
export type Feed = Answer<typeof readFeed>;
export type Post = Omit<Feed["posts"][number], "latest_replies"> & Partial<Pick<Feed["posts"][number], "latest_replies">>;
export type PostWithContext = Answer<typeof readPostWithContext>;
export type Tags = Answer<typeof readTags>;
export type Days = Answer<typeof readDays>;
export type TaskList = Answer<typeof readTasks>;
export type Task = TaskList["tasks"][number];
export type TaskWithContext = Answer<typeof readTaskWithContext>;
export type SavedTask = Answer<typeof editTask>;
export type Today = Answer<typeof readToday>;

export class ApiError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

/** A small value that components can follow. */
export function createStore<T>(value: T) {
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set(next: T) {
      value = next;
      for (const listener of listeners) listener();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
}
export const useStore = <T>(store: ReturnType<typeof createStore<T>>) =>
  useSyncExternalStore(store.subscribe, store.get);

/** Rises after every saved change, so that everything on screen is read again. */
const saves = createStore(0);
export const signedOut = createStore(false);

async function send<T>(method: string, path: string, body?: object): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      ...(body ? { headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new ApiError("offline", "The server cannot be reached.");
  }
  const answer = await response.json().catch(() => null);
  if (response.ok) return answer as T;
  if (response.status === 401 && path.startsWith("/v1/")) signedOut.set(true);
  if (response.status === 429) throw new ApiError("too_many", "Too many attempts. Wait a little.");
  // Our own errors sit under `error`. The sign-in library puts them at the top.
  const { code, message } = answer?.error ?? answer ?? {};
  throw new ApiError(String(code ?? "server_error"), String(message ?? "Something went wrong on the server."));
}

export const read = <T>(path: string) => send<T>("GET", path);

export async function save<T>(method: "POST" | "PATCH", path: string, body?: object): Promise<T> {
  const answer = await send<T>(method, path, body);
  saves.set(saves.get() + 1);
  return answer;
}

export interface Loaded<T> {
  data: T | null;
  error: ApiError | null;
  retry: () => void;
}

/** Reads a path, and reads it again after every saved change. */
export function useRead<T>(path: string): Loaded<T> {
  return useLoad(path, useCallback(() => read<T>(path), [path]));
}

/** Like `useRead`, for a list that arrives in pages. */
export function usePages<P extends { next: string | null }>(path: string) {
  const [asked, setAsked] = useState({ path, pages: 1 });
  const pages = asked.path === path ? asked.pages : 1;
  const load = useCallback(async () => {
    const all: P[] = [];
    let next: string | null = null;
    do {
      const separator = path.includes("?") ? "&" : "?";
      const page: P = await read<P>(next ? `${path}${separator}after=${encodeURIComponent(next)}` : path);
      all.push(page);
      next = page.next;
    } while (next && all.length < pages);
    return all;
  }, [path, pages]);
  const loaded = useLoad(path, load);
  return { ...loaded, hasMore: Boolean(loaded.data?.at(-1)?.next), more: () => setAsked({ path, pages: pages + 1 }) };
}

function useLoad<T>(key: string, load: () => Promise<T>): Loaded<T> {
  const version = useStore(saves);
  const [tries, setTries] = useState(0);
  const [state, setState] = useState<{ key: string; data: T | null; error: ApiError | null }>({
    key,
    data: null,
    error: null,
  });
  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setState({ key, data, error: null }),
      (error: ApiError) =>
        // Keep what is on screen when only the refresh failed.
        current && setState((old) => ({ key, data: old.key === key ? old.data : null, error })),
    );
    return () => {
      current = false;
    };
  }, [key, load, version, tries]);
  const fresh = state.key === key;
  return {
    data: fresh ? state.data : null,
    error: fresh ? state.error : null,
    retry: () => setTries(tries + 1),
  };
}
