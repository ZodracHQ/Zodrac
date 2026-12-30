import { readdir, readFile } from "node:fs/promises";
import { type Generated, Kysely, PostgresDialect, sql, type Transaction } from "kysely";
import { type Migration, Migrator } from "kysely/migration";
import pg from "pg";

export type Role = "owner" | "admin" | "member" | "viewer";
export type TaskStatus = "open" | "waiting" | "resting" | "done" | "let_go";

export interface Tables {
  /** Owned by the sign-in library. Only read here. */
  user: { id: string; name: string };
  person_setting: { user_id: string; time_zone: Generated<string>; return_slot: Generated<number> };
  space: {
    id: string;
    kind: "personal" | "shared";
    name: string;
    owner_id: string;
    last_change: Generated<number>;
    created_at: Generated<Date>;
  };
  membership: { space_id: string; user_id: string; role: Role; created_at: Generated<Date> };
  post: {
    id: string;
    space_id: string;
    author_id: string;
    reply_to: string | null;
    revision: Generated<number>;
    tags: string[];
    created_at: Generated<Date>;
    hidden_at: Date | null;
    erased_at: Date | null;
  };
  post_revision: {
    post_id: string;
    number: number;
    body: string | null;
    words: Generated<string>;
    created_at: Generated<Date>;
  };
  record: { id: string; space_id: string; kind: "task"; created_by: string; created_at: Generated<Date> };
  task: {
    id: string;
    space_id: string;
    parent_id: string | null;
    title: string;
    first_step: string | null;
    details: string | null;
    status: Generated<TaskStatus>;
    importance: Generated<number>;
    do_on: string | null;
    due_on: string | null;
    review_on: string | null;
    times_rested: Generated<number>;
    last_shown_on: string | null;
    closed_at: Date | null;
    version: Generated<number>;
    updated_at: Generated<Date>;
  };
  source_link: {
    id: Generated<string>;
    space_id: string;
    record_id: string;
    post_id: string;
    revision: number;
    start_at: number;
    end_at: number;
    words: string | null;
    created_at: Generated<Date>;
  };
  returned_task: { space_id: string; day: string; task_id: string; place: number };
  change: {
    space_id: string;
    number: number;
    actor_id: string;
    entity: "post" | "task";
    entity_id: string;
    action: string;
    before: object | null;
    after: object | null;
    version: number | null;
    undone: Generated<boolean>;
    created_at: Generated<Date>;
  };
}

export type Db = Kysely<Tables>;
export type Tx = Transaction<Tables>;

export function createPool(connectionString: string): pg.Pool {
  return new pg.Pool({
    connectionString,
    types: {
      getTypeParser(oid: number, format?: "text" | "binary") {
        // Keep calendar days as text: a day has no time zone.
        if (oid === pg.types.builtins.DATE) return (value: string) => value;
        // Change numbers stay far below 2^53.
        if (oid === pg.types.builtins.INT8) return Number;
        return pg.types.getTypeParser(oid, format as "text");
      },
    } as pg.CustomTypesConfig,
  });
}

export function createDb(pool: pg.Pool): Db {
  return new Kysely<Tables>({ dialect: new PostgresDialect({ pool }) });
}

/** Applies the SQL files in migrations/ that this database has not seen yet. */
export async function migrate(db: Db): Promise<void> {
  const folder = new URL("../migrations/", import.meta.url);
  const migrator = new Migrator({
    db,
    provider: {
      async getMigrations() {
        const migrations: Record<string, Migration> = {};
        for (const file of (await readdir(folder)).filter((name) => name.endsWith(".sql"))) {
          const text = await readFile(new URL(file, folder), "utf8");
          migrations[file.slice(0, -4)] = {
            async up(trx) {
              await sql.raw(text).execute(trx);
            },
          };
        }
        return migrations;
      },
    },
  });
  const { error } = await migrator.migrateToLatest();
  if (error) throw error;
}
