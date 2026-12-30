import type { Person } from "./access.ts";
import type { Db } from "./db.ts";

/**
 * Everything in the person's own space, in a form that can be read without
 * Zodrac. Raise `format` whenever the shape changes.
 */
export async function exportPersonalSpace(db: Db, person: Person) {
  const space = person.personalSpace;
  // One snapshot, so that no link points at something missing from the file.
  return db
    .transaction()
    .setIsolationLevel("repeatable read")
    .execute(async (tx) => ({
      format: "zodrac-export",
      format_version: 1,
      exported_at: new Date(),
      settings: await tx
        .selectFrom("person_setting")
        .select(["time_zone", "return_slot"])
        .where("user_id", "=", person.id)
        .executeTakeFirst(),
      posts: await tx.selectFrom("post").selectAll().where("space_id", "=", space).orderBy("created_at").execute(),
      post_revisions: await tx
        .selectFrom("post_revision as r")
        .innerJoin("post as p", "p.id", "r.post_id")
        .select(["r.post_id", "r.number", "r.body as text", "r.created_at"])
        .where("p.space_id", "=", space)
        .orderBy("r.post_id")
        .orderBy("r.number")
        .execute(),
      tasks: await tx
        .selectFrom("task as t")
        .innerJoin("record as r", "r.id", "t.id")
        .selectAll("t")
        .select("r.created_at")
        .where("t.space_id", "=", space)
        .orderBy("t.id")
        .execute(),
      source_links: await tx.selectFrom("source_link").selectAll().where("space_id", "=", space).execute(),
      changes: await tx.selectFrom("change").selectAll().where("space_id", "=", space).orderBy("number").execute(),
    }));
}
