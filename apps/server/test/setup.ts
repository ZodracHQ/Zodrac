import { randomUUID } from "node:crypto";
import { setTimeout } from "node:timers/promises";
import pg from "pg";
import { createApp } from "../src/app.ts";
import { createDb, createPool, migrate } from "../src/db.ts";

const ADMIN_URL = process.env.TEST_DATABASE_URL ?? "postgres://zodrac:dev@127.0.0.1:5432/zodrac";
export const PASSWORD = "a long test password";

/** A running app on a new, empty database, which is removed afterwards. */
export async function startApp(options: { openSignUp?: boolean } = {}) {
  const name = `zodrac_test_${randomUUID().replaceAll("-", "")}`;
  const admin = new pg.Client(ADMIN_URL);
  await admin.connect();
  await admin.query(`create database ${name}`);
  const url = new URL(ADMIN_URL);
  url.pathname = `/${name}`;
  const pool = createPool(url.href);
  await migrate(createDb(pool));
  const app = await createApp(
    {
      databaseUrl: url.href,
      baseUrl: "http://zodrac.test",
      authSecret: "0123456789abcdefghijklmnopqrstuvwxyzABCDEF",
      host: "127.0.0.1",
      port: 0,
      openSignUp: options.openSignUp ?? true,
      limitSignIn: false,
      trustedProxies: [],
      webFolder: null,
      log: false,
    },
    pool,
  );

  async function signUp(personName: string) {
    const response = await app.inject({
      method: "POST",
      url: "/auth/sign-up/email",
      payload: { name: personName, email: `${personName.toLowerCase()}@example.com`, password: PASSWORD },
    });
    if (response.statusCode !== 200) throw new Error(response.body);
    const cookie = response.cookies.map((c) => `${c.name}=${encodeURIComponent(c.value)}`).join("; ");
    const call = async (method: "GET" | "POST" | "PATCH", path: string, payload?: object) => {
      const result = await app.inject({
        method,
        url: `/v1${path}`,
        headers: { cookie },
        ...(payload ? { payload } : {}),
      });
      return { status: result.statusCode, body: result.json() };
    };
    const me = (await call("GET", "/me")).body;
    return { id: me.id as string, space: me.personal_space as string, cookie, call };
  }

  return {
    app,
    pool,
    signUp,
    async stop() {
      await app.close();
      await pool.end();
      // The pool answers before the database has noticed that it is gone.
      const connected = "select 1 from pg_stat_activity where datname = $1";
      while ((await admin.query(connected, [name])).rowCount) await setTimeout(20);
      await admin.query(`drop database ${name}`);
      await admin.end();
    },
  };
}

export type Running = Awaited<ReturnType<typeof startApp>>;
export type Tester = Awaited<ReturnType<Running["signUp"]>>;
export { randomUUID as newId };
