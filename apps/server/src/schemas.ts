import { Type } from "@fastify/type-provider-typebox";

const closed = { additionalProperties: false } as const;

/** IDs are made on the device, so that a retry cannot create something twice. */
export const Id = Type.String({
  pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
  description: "A lowercase UUID. Version 7 is recommended.",
});
export const Day = Type.String({ format: "date", pattern: "^[12]\\d{3}-", description: "YYYY-MM-DD" });

const text = (maxLength: number) => Type.String({ minLength: 1, maxLength, pattern: "\\S" });
const nullable = <T extends Parameters<typeof Type.Union>[0][number]>(schema: T) =>
  Type.Union([schema, Type.Null()]);

export const PostText = text(50_000);
export const IdParams = Type.Object({ id: Id });
export const SpaceParams = Type.Object({ spaceId: Id });
export const ChangeParams = Type.Object({ spaceId: Id, number: Type.String({ pattern: "^[1-9]\\d{0,14}$" }) });

export const FeedQuery = Type.Object(
  {
    after: Type.Optional(Type.String({ maxLength: 200, description: "The `next` value of the previous page" })),
    q: Type.Optional(Type.String({ minLength: 1, maxLength: 200, description: "Words to find" })),
    tag: Type.Optional(Type.String({ minLength: 1, maxLength: 200 })),
    day: Type.Optional(Day),
    hidden: Type.Optional(Type.Literal("true", { description: "Show hidden posts instead" })),
  },
  closed,
);

export const DaysQuery = Type.Object({ month: Type.String({ pattern: "^[12]\\d{3}-(0[1-9]|1[0-2])$" }) }, closed);

export const NewPost = Type.Object({ id: Id, text: PostText, reply_to: Type.Optional(Id) }, closed);
export const PostEdit = Type.Object(
  {
    text: Type.Optional(PostText),
    revision: Type.Optional(Type.Integer({ description: "The version you edited. Refused if it is no longer the latest" })),
    hidden: Type.Optional(Type.Boolean()),
  },
  { ...closed, minProperties: 1 },
);

export const TaskQuery = Type.Object(
  {
    status: Type.Optional(
      Type.Union([
        Type.Literal("live", { description: "Open, waiting and resting" }),
        Type.Literal("open"),
        Type.Literal("waiting"),
        Type.Literal("resting"),
        Type.Literal("done"),
        Type.Literal("let_go"),
      ]),
    ),
    after: Type.Optional(Id),
  },
  closed,
);

const taskFields = {
  first_step: Type.Optional(nullable(text(500))),
  details: Type.Optional(nullable(text(50_000))),
  importance: Type.Optional(Type.Integer({ minimum: 0, maximum: 3 })),
  do_on: Type.Optional(nullable(Day)),
  due_on: Type.Optional(nullable(Day)),
};

export const NewTask = Type.Object(
  {
    id: Id,
    title: Type.Optional(text(500)),
    parent_id: Type.Optional(Id),
    source: Type.Optional(
      Type.Object(
        {
          post_id: Id,
          revision: Type.Integer({ minimum: 1, maximum: 2_000_000_000 }),
          start: Type.Integer({ minimum: 0, maximum: 50_000 }),
          end: Type.Integer({ minimum: 1, maximum: 50_000 }),
          words: Type.String({ maxLength: 50_000, description: "Must match the post at these positions" }),
        },
        { ...closed, description: "The words of a post this task comes from" },
      ),
    ),
    ...taskFields,
  },
  closed,
);

export const TaskEdit = Type.Object(
  {
    version: Type.Optional(Type.Integer({ description: "Refused if the task has changed since this version" })),
    title: Type.Optional(text(500)),
    status: Type.Optional(
      Type.Union([Type.Literal("open"), Type.Literal("waiting"), Type.Literal("done"), Type.Literal("let_go")]),
    ),
    /** When a waiting task comes back. */
    check_in_on: Type.Optional(Day),
    ...taskFields,
  },
  { ...closed, minProperties: 1 },
);

export const TaskAnswer = Type.Object(
  { answer: Type.Union([Type.Literal("today"), Type.Literal("not_now"), Type.Literal("let_go")]) },
  closed,
);

export const SettingsEdit = Type.Object(
  {
    time_zone: Type.Optional(Type.String({ maxLength: 100, description: "For example Africa/Cairo" })),
    return_slot: Type.Optional(Type.Integer({ minimum: 1, maximum: 7 })),
  },
  { ...closed, minProperties: 1 },
);
