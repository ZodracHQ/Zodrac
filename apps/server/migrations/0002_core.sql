-- The center of Zodrac: spaces, posts, records, and the links between them.
--
-- Rules the database enforces itself, so that no bug above it can break them:
--   * Everything belongs to exactly one space, and links never cross spaces.
--   * A live task always has a review day. It cannot be forgotten.
--   * A link remembers the exact version of the post and the words it came from.

create table person_setting (
  user_id     uuid primary key references "user" (id) on delete cascade,
  time_zone   text not null default 'UTC',
  return_slot smallint not null default 3 check (return_slot between 1 and 7)
);

create table space (
  id             uuid primary key,
  kind           text not null check (kind in ('personal', 'shared')),
  name           text not null,
  owner_id       uuid not null references "user" (id),
  -- Number of the last change. Locking this row gives every space one order
  -- of changes, which offline sync will rely on.
  last_change    bigint not null default 0,
  created_at     timestamptz not null default now()
);
create unique index space_one_personal on space (owner_id) where kind = 'personal';

create table membership (
  space_id   uuid not null references space (id) on delete cascade,
  user_id    uuid not null references "user" (id) on delete cascade,
  role       text not null check (role in ('owner', 'admin', 'member', 'viewer')),
  created_at timestamptz not null default now(),
  primary key (space_id, user_id)
);
create index membership_user on membership (user_id);

create table post (
  id         uuid primary key,
  space_id   uuid not null references space (id) on delete cascade,
  author_id  uuid not null references "user" (id),
  reply_to   uuid,
  revision   integer not null default 1,
  tags       text[] not null default '{}',
  -- Milliseconds only, because the feed's page cursor travels through JSON.
  created_at timestamptz(3) not null default now(),
  hidden_at  timestamptz,
  erased_at  timestamptz,
  unique (space_id, id),
  foreign key (space_id, reply_to) references post (space_id, id),
  check (reply_to <> id)
);
create index post_feed on post (space_id, created_at desc, id desc) where reply_to is null;
create index post_replies on post (reply_to, created_at) where reply_to is not null;
create index post_tags on post using gin (tags);

-- Every version of a post. Erasing a post clears `body` in all of them.
create table post_revision (
  post_id    uuid not null references post (id) on delete cascade,
  number     integer not null check (number > 0),
  body       text,
  words      tsvector generated always as (to_tsvector('simple', coalesce(body, ''))) stored,
  created_at timestamptz not null default now(),
  primary key (post_id, number)
);
create index post_revision_words on post_revision using gin (words);

-- Anything structured: a task today; notes, events and contacts later.
create table record (
  id         uuid primary key,
  space_id   uuid not null references space (id) on delete cascade,
  kind       text not null check (kind in ('task')),
  created_by uuid not null references "user" (id),
  created_at timestamptz not null default now(),
  unique (space_id, id)
);

create table task (
  id            uuid primary key,
  space_id      uuid not null,
  parent_id     uuid,
  title         text not null check (title <> ''),
  first_step    text,
  details       text,
  status        text not null default 'open'
                check (status in ('open', 'waiting', 'resting', 'done', 'let_go')),
  importance    smallint not null default 0 check (importance between 0 and 3),
  do_on         date,
  due_on        date,
  review_on     date,
  times_rested  integer not null default 0,
  last_shown_on date,
  closed_at     timestamptz,
  version       integer not null default 1,
  updated_at    timestamptz not null default now(),
  unique (space_id, id),
  foreign key (space_id, id) references record (space_id, id) on delete cascade,
  foreign key (space_id, parent_id) references task (space_id, id),
  check (parent_id <> id),
  -- The founder's promise: a live task always comes back.
  constraint task_never_disappears
    check ((status in ('done', 'let_go')) = (review_on is null)),
  check ((status in ('done', 'let_go')) = (closed_at is not null))
);
create index task_review on task (space_id, review_on) where review_on is not null;
create index task_parent on task (parent_id) where parent_id is not null;

-- "Why is this here?" A record made from a post points at the exact words.
create table source_link (
  id         uuid primary key default gen_random_uuid(),
  space_id   uuid not null,
  record_id  uuid not null,
  post_id    uuid not null,
  revision   integer not null,
  start_at   integer not null check (start_at >= 0),
  end_at     integer not null check (end_at > start_at),
  -- A copy that proves the positions are right. Cleared when the post is erased.
  words      text,
  created_at timestamptz not null default now(),
  foreign key (space_id, record_id) references record (space_id, id) on delete cascade,
  foreign key (space_id, post_id) references post (space_id, id) on delete cascade,
  foreign key (post_id, revision) references post_revision (post_id, number) on delete cascade
);
create index source_link_record on source_link (record_id);
create index source_link_post on source_link (post_id);

-- Which tasks came back on which day, so the day's choice stays the same.
create table returned_task (
  space_id uuid not null references space (id) on delete cascade,
  day      date not null,
  task_id  uuid not null references task (id) on delete cascade,
  place    smallint not null,
  primary key (space_id, day, task_id)
);

-- Every change, in one order per space. Holds no post text, so that erasing
-- a post really removes it.
create table change (
  space_id   uuid not null references space (id) on delete cascade,
  number     bigint not null,
  actor_id   uuid not null references "user" (id),
  entity     text not null check (entity in ('post', 'task')),
  entity_id  uuid not null,
  action     text not null,
  before     jsonb,
  after      jsonb,
  version    integer,
  undone     boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (space_id, number)
);
create index change_entity on change (entity_id, number);
