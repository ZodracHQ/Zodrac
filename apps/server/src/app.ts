import swagger from "@fastify/swagger";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { isTimeZone } from "@zodrac/core";
import Fastify from "fastify";
import type { Pool } from "pg";
import { loadPerson, type Person } from "./access.ts";
import { CALLER_ADDRESS, createAuth } from "./auth.ts";
import type { Config } from "./config.ts";
import { createDb } from "./db.ts";
import { exportPersonalSpace } from "./export.ts";
import { createPost, editPost, erasePost, readFeed, readPostWithContext, readTags } from "./posts.ts";
import { Problem } from "./problem.ts";
import {
  ChangeParams,
  FeedQuery,
  IdParams,
  NewPost,
  NewTask,
  PostEdit,
  SettingsEdit,
  SpaceParams,
  TaskAnswer,
  TaskEdit,
  TaskQuery,
} from "./schemas.ts";
import { answerTask, createTask, editTask, readTasks, readTaskWithContext, undoChange } from "./tasks.ts";
import { readToday } from "./today.ts";

declare module "fastify" {
  interface FastifyRequest {
    person: Person;
  }
}

export async function createApp(config: Config, pool: Pool) {
  const db = createDb(pool);
  const auth = createAuth(pool, config);
  const app = Fastify({
    logger: config.log,
    trustProxy: config.trustedProxies.length > 0 ? config.trustedProxies : false,
    // Refuse unknown fields and wrong types instead of quietly fixing them.
    ajv: { customOptions: { removeAdditional: false, coerceTypes: false } },
  }).withTypeProvider<TypeBoxTypeProvider>();

  await app.register(swagger, {
    openapi: { info: { title: "Zodrac API", version: "0.1.0", description: "Early version. It will change." } },
  });

  app.setErrorHandler((error: Error & { statusCode?: number; validation?: unknown }, request, reply) => {
    if (error instanceof Problem) {
      return reply.code(error.status).send({ error: { code: error.code, message: error.message } });
    }
    if (error.validation || (error.statusCode && error.statusCode < 500)) {
      return reply.code(error.statusCode ?? 400).send({ error: { code: "bad_request", message: error.message } });
    }
    request.log.error(error);
    return reply.code(500).send({ error: { code: "server_error", message: "Something went wrong on the server." } });
  });
  app.setNotFoundHandler((_request, reply) =>
    reply.code(404).send({ error: { code: "not_found", message: "Not found." } }),
  );

  // Another website must not be able to act with a signed-in person's cookie.
  app.addHook("onRequest", async (request) => {
    const { origin } = request.headers;
    if (request.method !== "GET" && request.method !== "HEAD" && origin !== undefined && origin !== config.baseUrl) {
      throw new Problem(403, "wrong_origin", "This request came from another website.");
    }
  });

  app.get("/health", async () => {
    await pool.query("select 1");
    return { ok: true };
  });

  app.route({
    method: ["GET", "POST"],
    url: "/auth/*",
    schema: { hide: true },
    async handler(request, reply) {
      const headers = new Headers();
      for (const [name, value] of Object.entries(request.headers)) {
        if (value !== undefined && name !== "content-length") headers.set(name, String(value));
      }
      headers.set(CALLER_ADDRESS, request.ip);
      const response = await auth.handler(
        new Request(new URL(request.url, config.baseUrl), {
          method: request.method,
          headers,
          ...(request.body ? { body: JSON.stringify(request.body) } : {}),
        }),
      );
      reply.code(response.status);
      for (const [name, value] of response.headers) if (name !== "set-cookie") reply.header(name, value);
      for (const cookie of response.headers.getSetCookie()) reply.header("set-cookie", cookie);
      return reply.send(await response.text());
    },
  });

  // Everything registered in here needs a signed-in person.
  await app.register(
    async (scope) => {
      const api = scope.withTypeProvider<TypeBoxTypeProvider>();
      api.decorateRequest("person");
      api.addHook("onRequest", async (request) => {
        const headers = new Headers({ cookie: request.headers.cookie ?? "" });
        const session = await auth.api.getSession({ headers });
        if (!session) throw new Problem(401, "signed_out", "Sign in first.");
        request.person = await loadPerson(db, session.user);
      });
      api.addHook("onSend", async (_request, reply) => {
        reply.header("cache-control", "no-store");
      });

      api.get("/openapi.json", { schema: { hide: true } }, async () => app.swagger());

      const readMe = async (person: Person) => ({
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
      });
      api.get("/me", ({ person }) => readMe(person));
      api.patch("/me/settings", { schema: { body: SettingsEdit } }, async ({ person, body }) => {
        if (body.time_zone !== undefined && !isTimeZone(body.time_zone)) {
          throw new Problem(400, "bad_time_zone", "This time zone is not known.");
        }
        await db.updateTable("person_setting").set(body).where("user_id", "=", person.id).execute();
        return readMe(person);
      });

      api.get("/today", ({ person }) => readToday(db, person));
      api.get("/export", async ({ person }, reply) => {
        reply.header("content-disposition", 'attachment; filename="zodrac-export.json"');
        return exportPersonalSpace(db, person);
      });

      api.get(
        "/spaces/:spaceId/posts",
        { schema: { params: SpaceParams, querystring: FeedQuery } },
        ({ person, params, query }) => readFeed(db, person, params.spaceId, query),
      );
      api.post(
        "/spaces/:spaceId/posts",
        { schema: { params: SpaceParams, body: NewPost } },
        async ({ person, params, body }, reply) => {
          const { created, post } = await createPost(db, person, params.spaceId, body);
          return reply.code(created ? 201 : 200).send(post);
        },
      );
      api.get("/spaces/:spaceId/tags", { schema: { params: SpaceParams } }, ({ person, params }) =>
        readTags(db, person, params.spaceId),
      );
      api.get("/posts/:id", { schema: { params: IdParams } }, ({ person, params }) =>
        readPostWithContext(db, person, params.id),
      );
      api.patch("/posts/:id", { schema: { params: IdParams, body: PostEdit } }, ({ person, params, body }) =>
        editPost(db, person, params.id, body),
      );
      api.post("/posts/:id/erase", { schema: { params: IdParams } }, ({ person, params }) =>
        erasePost(db, person, params.id),
      );

      api.get(
        "/spaces/:spaceId/tasks",
        { schema: { params: SpaceParams, querystring: TaskQuery } },
        ({ person, params, query }) => readTasks(db, person, params.spaceId, query),
      );
      api.post(
        "/spaces/:spaceId/tasks",
        { schema: { params: SpaceParams, body: NewTask } },
        async ({ person, params, body }, reply) => {
          const { created, task } = await createTask(db, person, params.spaceId, body);
          return reply.code(created ? 201 : 200).send(task);
        },
      );
      api.get("/tasks/:id", { schema: { params: IdParams } }, ({ person, params }) =>
        readTaskWithContext(db, person, params.id),
      );
      api.patch("/tasks/:id", { schema: { params: IdParams, body: TaskEdit } }, ({ person, params, body }) =>
        editTask(db, person, params.id, body),
      );
      api.post(
        "/tasks/:id/answer",
        { schema: { params: IdParams, body: TaskAnswer } },
        ({ person, params, body }) => answerTask(db, person, params.id, body),
      );
      api.post("/spaces/:spaceId/changes/:number/undo", { schema: { params: ChangeParams } }, ({ person, params }) =>
        undoChange(db, person, params.spaceId, Number(params.number)),
      );
    },
    { prefix: "/v1" },
  );

  return app;
}
