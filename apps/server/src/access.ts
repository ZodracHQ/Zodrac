import { randomUUID } from "node:crypto";
import type { Db, Role } from "./db.ts";
import { notFound, Problem } from "./problem.ts";

/**
 * The one place that decides who may see or change what.
 *
 * A `Person` is built once per request from the membership table. Every query
 * for content is limited to `spaceIds`, or goes through `mayRead`/`mayWrite`.
 */
export class Person {
  readonly id: string;
  readonly name: string;
  readonly personalSpace: string;
  readonly #roles: Map<string, Role>;

  constructor(id: string, name: string, personalSpace: string, roles: Map<string, Role>) {
    this.id = id;
    this.name = name;
    this.personalSpace = personalSpace;
    this.#roles = roles;
  }

  get spaceIds(): string[] {
    return [...this.#roles.keys()];
  }

  mayRead(spaceId: string): void {
    if (!this.#roles.has(spaceId)) throw notFound();
  }

  mayWrite(spaceId: string): void {
    const role = this.#roles.get(spaceId);
    if (!role) throw notFound();
    if (role === "viewer") throw new Problem(403, "read_only", "You can read this space but not change it.");
  }
}

export async function loadPerson(db: Db, user: { id: string; name: string }): Promise<Person> {
  const rows = () =>
    db
      .selectFrom("membership as m")
      .innerJoin("space as s", "s.id", "m.space_id")
      .select(["s.id", "s.kind", "s.owner_id", "m.role"])
      .where("m.user_id", "=", user.id)
      .execute();
  const isTheirs = (s: { kind: string; owner_id: string }) => s.kind === "personal" && s.owner_id === user.id;

  let spaces = await rows();
  if (!spaces.some(isTheirs)) {
    await createPersonalSpace(db, user.id);
    spaces = await rows();
  }
  return new Person(
    user.id,
    user.name,
    spaces.find(isTheirs)!.id,
    new Map(spaces.map((s) => [s.id, s.role])),
  );
}

async function createPersonalSpace(db: Db, userId: string): Promise<void> {
  await db.transaction().execute(async (tx) => {
    await tx
      .insertInto("person_setting")
      .values({ user_id: userId })
      .onConflict((c) => c.doNothing())
      .execute();
    const space = await tx
      .insertInto("space")
      .values({ id: randomUUID(), kind: "personal", name: "Me", owner_id: userId })
      // Two first requests may arrive together. The second one finds the space.
      .onConflict((c) => c.column("owner_id").where("kind", "=", "personal").doNothing())
      .returning("id")
      .executeTakeFirst();
    if (space) {
      await tx
        .insertInto("membership")
        .values({ space_id: space.id, user_id: userId, role: "owner" })
        .execute();
    }
  });
}
