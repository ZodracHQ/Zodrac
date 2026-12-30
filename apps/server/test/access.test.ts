import { afterAll, beforeAll, expect, it } from "vitest";
import { newId, PASSWORD, type Running, startApp, type Tester } from "./setup.ts";

let server: Running;
let mona: Tester;
let omar: Tester;
let circle: string;
beforeAll(async () => {
  server = await startApp();
  mona = await server.signUp("Mona");
  omar = await server.signUp("Omar");
  circle = newId();
  await server.pool.query("insert into space (id, kind, name, owner_id) values ($1, 'shared', 'Shop', $2)", [circle, mona.id]);
  await server.pool.query("insert into membership (space_id, user_id, role) values ($1, $2, 'owner'), ($1, $3, 'viewer')", [
    circle,
    mona.id,
    omar.id,
  ]);
});
afterAll(() => server.stop());

/** Every request the API answers. A new route must be added here, or the test below fails. */
const requests = (space: string, post: string, task: string) =>
  [
    ["GET", "/v1/openapi.json"],
    ["GET", "/v1/me"],
    ["PATCH", "/v1/me/settings", { return_slot: 3 }],
    ["GET", "/v1/today"],
    ["GET", "/v1/export"],
    ["GET", `/v1/spaces/${space}/posts`],
    ["POST", `/v1/spaces/${space}/posts`, { id: newId(), text: "Hello" }],
    ["GET", `/v1/spaces/${space}/tags`],
    ["GET", `/v1/spaces/${space}/days?month=2026-12`],
    ["GET", `/v1/posts/${post}`],
    ["PATCH", `/v1/posts/${post}`, { text: "Changed" }],
    ["POST", `/v1/posts/${post}/erase`],
    ["GET", `/v1/spaces/${space}/tasks`],
    ["POST", `/v1/spaces/${space}/tasks`, { id: newId(), title: "Hello" }],
    ["GET", `/v1/tasks/${task}`],
    ["PATCH", `/v1/tasks/${task}`, { title: "Changed" }],
    ["POST", `/v1/tasks/${task}/answer`, { answer: "let_go" }],
    ["POST", `/v1/spaces/${space}/changes/1/undo`],
  ] as ["GET" | "POST" | "PATCH", string, object?][];

const content = async (person: Tester, space: string) => {
  const post = (await person.call("POST", `/spaces/${space}/posts`, { id: newId(), text: "Salaries" })).body.id;
  const task = (await person.call("POST", `/spaces/${space}/tasks`, { id: newId(), title: "Pay" })).body.id;
  return { post, task };
};

const send = (request: [string, string, object?], cookie?: string) =>
  server.app.inject({
    method: request[0] as "GET",
    url: request[1],
    headers: cookie ? { cookie } : {},
    ...(request[2] ? { payload: request[2] } : {}),
  });

it("covers every route", () => {
  const known = requests("s", "p", "t").length;
  const tree = server.app.printRoutes({ commonPrefix: false });
  const routes = [...tree.matchAll(/\(([^)]+)\)/g)].flatMap((m) => m[1]!.split(", ")).filter((m) => m !== "HEAD");
  // Beside /v1 there are only /health and /about (GET), and /auth/* (GET and POST).
  expect(routes.length - 4).toBe(known);
});

it("answers nothing to someone who is not signed in", async () => {
  const { post, task } = await content(mona, mona.space);
  for (const request of requests(mona.space, post, task)) {
    expect((await send(request)).statusCode, request.join(" ")).toBe(401);
  }
});

it("does not reveal a space to someone outside it", async () => {
  const { post, task } = await content(mona, mona.space);
  for (const request of requests(mona.space, post, task).slice(5)) {
    const response = await send(request, omar.cookie);
    expect(response.statusCode, request.join(" ")).toBe(404);
    expect(response.json()).toEqual({ error: { code: "not_found", message: "Not found." } });
  }
  expect((await mona.call("GET", `/posts/${post}`)).body.text).toBe("Salaries");
});

it("lets a viewer read a shared space and change nothing", async () => {
  const { post, task } = await content(mona, circle);
  for (const request of requests(circle, post, task).slice(5)) {
    const response = await send(request, omar.cookie);
    expect(response.statusCode, request.join(" ")).toBe(request[0] === "GET" ? 200 : 403);
  }
});

it("lets only the author change a post, and never links across spaces", async () => {
  await server.pool.query("update membership set role = 'member' where space_id = $1 and user_id = $2", [circle, omar.id]);
  const { post } = await content(mona, circle);
  expect((await omar.call("PATCH", `/posts/${post}`, { text: "Mine now" })).status).toBe(403);
  expect((await omar.call("POST", `/posts/${post}/erase`)).status).toBe(403);
  const source = { post_id: post, revision: 1, start: 0, end: 8, words: "Salaries" };
  expect((await omar.call("POST", `/spaces/${circle}/tasks`, { id: newId(), source })).status).toBe(201);
  expect((await omar.call("POST", `/spaces/${omar.space}/tasks`, { id: newId(), source })).status).toBe(404);
  expect((await omar.call("POST", `/spaces/${omar.space}/posts`, { id: newId(), text: "x", reply_to: post })).status).toBe(404);
  expect((await omar.call("POST", `/spaces/${omar.space}/posts`, { id: post, text: "x" })).status).toBe(409);
});

it("refuses requests sent by another website", async () => {
  const response = await server.app.inject({
    method: "POST",
    url: `/v1/spaces/${mona.space}/posts`,
    headers: { cookie: mona.cookie, origin: "https://evil.example" },
    payload: { id: newId(), text: "Injected" },
  });
  expect(response.statusCode).toBe(403);
});

it("signs out, and signs in again with the right password only", async () => {
  const sara = await server.signUp("Sara");
  const auth = (path: string, payload: object, cookie = "") =>
    server.app.inject({ method: "POST", url: `/auth/${path}`, headers: { cookie, origin: "http://zodrac.test" }, payload });
  expect((await auth("sign-out", {}, sara.cookie)).statusCode).toBe(200);
  expect((await sara.call("GET", "/me")).status).toBe(401);
  expect((await auth("sign-in/email", { email: "sara@example.com", password: "wrong password!" })).statusCode).toBe(401);
  expect((await auth("sign-in/email", { email: "sara@example.com", password: PASSWORD })).statusCode).toBe(200);
});

it("closes sign-up after the first account unless the owner opens it", async () => {
  const own = await startApp({ openSignUp: false });
  try {
    await own.signUp("Owner");
    await expect(own.signUp("Stranger")).rejects.toThrow("Sign-up is closed");
  } finally {
    await own.stop();
  }
});
