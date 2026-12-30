import { type Day, dayIn, isTimeZone } from "@zodrac/core";
import { sql } from "kysely";
import type { Static } from "typebox";
import type { Person } from "./access.ts";
import type { Db, Tx } from "./db.ts";
import { Problem } from "./problem.ts";
import type { SettingsEdit } from "./schemas.ts";

export async function readMe(db: Db, person: Person) {
  return {
    id: person.id,
    name: person.name,
    personal_space: person.personalSpace,
    settings: await db
      .selectFrom("person_setting")
      .select(["time_zone", "return_slot"])
      .where("user_id", "=", person.id)
      .executeTakeFirstOrThrow(),
    spaces: await db
      .selectFrom("space as s")
      .innerJoin("membership as m", "m.space_id", "s.id")
      .select(["s.id", "s.kind", "s.name", "m.role"])
      .where("m.user_id", "=", person.id)
      .orderBy("s.created_at")
      .execute(),
  };
}

export async function editSettings(db: Db, person: Person, edit: Static<typeof SettingsEdit>) {
  if (edit.time_zone !== undefined && !(isTimeZone(edit.time_zone) && (await databaseKnows(db, edit.time_zone)))) {
    throw new Problem(400, "bad_time_zone", "This time zone is not known.");
  }
  await db.updateTable("person_setting").set(edit).where("user_id", "=", person.id).execute();
  return readMe(db, person);
}

/** Node.js and PostgreSQL each carry their own list of time zones. */
async function databaseKnows(db: Db, zone: string): Promise<boolean> {
  const { rows } = await sql`select 1 from pg_timezone_names where lower(name) = lower(${zone})`.execute(db);
  return rows.length > 0;
}

export async function timeZone(db: Db | Tx, person: Person): Promise<string> {
  const { time_zone } = await db
    .selectFrom("person_setting")
    .select("time_zone")
    .where("user_id", "=", person.id)
    .executeTakeFirstOrThrow();
  return time_zone;
}

export async function today(db: Db | Tx, person: Person): Promise<Day> {
  return dayIn(await timeZone(db, person), new Date());
}
