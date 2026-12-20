-- Pass It On: one table that stores every kind of record as JSON.
-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.docs (
  col         text        not null,                 -- collection: opps, noms, members, ...
  id          text        not null,                 -- record id within the collection
  owner       text,                                 -- anonymous user id that created it
  data        jsonb       not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (col, id)
);

create index if not exists docs_col_updated_idx on public.docs (col, updated_at desc);
create index if not exists docs_col_owner_idx   on public.docs (col, owner);

-- Lock the table down. With RLS on and no policies, the public (anon) key can do
-- nothing. Only the server, using the service_role key, reads and writes.
alter table public.docs enable row level security;
