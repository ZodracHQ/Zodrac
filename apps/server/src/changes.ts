import type { Db, Tables, Tx } from "./db.ts";

interface NewChange {
  spaceId: string;
  actorId: string;
  entity: Tables["change"]["entity"];
  entityId: string;
  action: string;
  before?: object;
  after?: object;
  version?: number;
}

/**
 * Runs a write to one space. Writes to the same space wait for each other, so
 * changes are numbered without gaps in the order they were saved.
 */
export function inSpace<T>(db: Db, spaceId: string, work: (tx: Tx) => Promise<T>): Promise<T> {
  return db.transaction().execute(async (tx) => {
    await tx.selectFrom("space").select("id").where("id", "=", spaceId).forUpdate().execute();
    return work(tx);
  });
}

/** Must be called inside `inSpace`. Never pass the text of a post. */
export async function recordChange(tx: Tx, change: NewChange): Promise<number> {
  const { last_change } = await tx
    .updateTable("space")
    .set((eb) => ({ last_change: eb("last_change", "+", 1) }))
    .where("id", "=", change.spaceId)
    .returning("last_change")
    .executeTakeFirstOrThrow();
  await tx
    .insertInto("change")
    .values({
      space_id: change.spaceId,
      number: last_change,
      actor_id: change.actorId,
      entity: change.entity,
      entity_id: change.entityId,
      action: change.action,
      before: change.before ?? null,
      after: change.after ?? null,
      version: change.version ?? null,
    })
    .execute();
  return last_change;
}
