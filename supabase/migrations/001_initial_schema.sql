-- HomeBase initial schema
-- Run via: supabase db push

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

CREATE TABLE households (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text        NOT NULL,
  address    text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE household_members (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id uuid NOT NULL REFERENCES households(id)  ON DELETE CASCADE,
  user_id      uuid NOT NULL REFERENCES auth.users(id)  ON DELETE CASCADE,
  role         text NOT NULL CHECK (role IN ('owner', 'member')),
  display_name text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (household_id, user_id)
);

CREATE TABLE tasks (
  id           uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id uuid        NOT NULL REFERENCES households(id)        ON DELETE CASCADE,
  domain       text        CHECK (domain IN ('house','finances','garden','family','vehicle','admin')),
  title        text        NOT NULL,
  notes        text,
  status       text        NOT NULL DEFAULT 'open'   CHECK (status   IN ('open','done','snoozed')),
  priority     text        NOT NULL DEFAULT 'med'    CHECK (priority IN ('high','med','low')),
  due_date     date,
  recurrence   jsonb,
  assigned_to  uuid        REFERENCES household_members(id) ON DELETE SET NULL,
  source       text        NOT NULL DEFAULT 'manual' CHECK (source   IN ('manual','gmail','document')),
  source_ref   text,
  amount       numeric,
  currency     text        NOT NULL DEFAULT 'NZD',
  created_at   timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  snoozed_until date
);

CREATE TABLE gmail_sync_log (
  id                 uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id       uuid        NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  thread_id          text        UNIQUE,
  subject            text,
  sender             text,
  received_at        timestamptz,
  classified_domain  text,
  classified_action  text,
  confidence         numeric,
  task_id            uuid        REFERENCES tasks(id) ON DELETE SET NULL,
  raw_snippet        text,
  synced_at          timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE providers (
  id             uuid    PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id   uuid    NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  name           text    NOT NULL,
  domain         text,
  email_patterns text[],
  category       text,
  account_ref    text,
  typical_amount numeric,
  billing_cycle  text
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

CREATE INDEX idx_household_members_user_id   ON household_members (user_id);
CREATE INDEX idx_household_members_household ON household_members (household_id);
CREATE INDEX idx_tasks_household             ON tasks (household_id);
CREATE INDEX idx_tasks_status                ON tasks (household_id, status);
CREATE INDEX idx_tasks_due_date              ON tasks (due_date) WHERE status = 'open';
CREATE INDEX idx_gmail_sync_log_household    ON gmail_sync_log (household_id);
CREATE INDEX idx_providers_household         ON providers (household_id);

-- ---------------------------------------------------------------------------
-- RLS helper
-- Returns the set of household_ids the calling user belongs to.
-- SECURITY DEFINER + fixed search_path avoids infinite recursion when
-- RLS policies on household_members reference the same table.
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION get_my_household_ids()
RETURNS SETOF uuid
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT household_id
  FROM   household_members
  WHERE  user_id = auth.uid();
$$;

-- ---------------------------------------------------------------------------
-- Enable RLS
-- ---------------------------------------------------------------------------

ALTER TABLE households        ENABLE ROW LEVEL SECURITY;
ALTER TABLE household_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks              ENABLE ROW LEVEL SECURITY;
ALTER TABLE gmail_sync_log     ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers          ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------------
-- RLS policies — households
-- ---------------------------------------------------------------------------

CREATE POLICY "households: members can read"
  ON households FOR SELECT
  USING (id = ANY(ARRAY(SELECT get_my_household_ids())));

-- Allow insert so sign-up flow can create the first household before the
-- member row exists. The app must immediately insert a member row.
CREATE POLICY "households: authenticated can create"
  ON households FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "households: members can update"
  ON households FOR UPDATE
  USING (id = ANY(ARRAY(SELECT get_my_household_ids())));

-- ---------------------------------------------------------------------------
-- RLS policies — household_members
-- get_my_household_ids() is SECURITY DEFINER so it reads household_members
-- without triggering this policy → no recursion.
-- ---------------------------------------------------------------------------

CREATE POLICY "household_members: members can read"
  ON household_members FOR SELECT
  USING (household_id = ANY(ARRAY(SELECT get_my_household_ids())));

-- Allow self-insert (new owner joining their own household).
-- Owners can also add further members.
CREATE POLICY "household_members: self or owner can insert"
  ON household_members FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM household_members hm
      WHERE hm.household_id = household_members.household_id
        AND hm.user_id = auth.uid()
        AND hm.role = 'owner'
    )
  );

CREATE POLICY "household_members: members can update own row"
  ON household_members FOR UPDATE
  USING (user_id = auth.uid());

-- Members can leave; owners can remove anyone.
CREATE POLICY "household_members: self or owner can delete"
  ON household_members FOR DELETE
  USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM household_members hm
      WHERE hm.household_id = household_members.household_id
        AND hm.user_id = auth.uid()
        AND hm.role = 'owner'
    )
  );

-- ---------------------------------------------------------------------------
-- RLS policies — tasks
-- ---------------------------------------------------------------------------

CREATE POLICY "tasks: household members full access"
  ON tasks FOR ALL
  USING     (household_id = ANY(ARRAY(SELECT get_my_household_ids())))
  WITH CHECK (household_id = ANY(ARRAY(SELECT get_my_household_ids())));

-- ---------------------------------------------------------------------------
-- RLS policies — gmail_sync_log
-- ---------------------------------------------------------------------------

CREATE POLICY "gmail_sync_log: household members full access"
  ON gmail_sync_log FOR ALL
  USING     (household_id = ANY(ARRAY(SELECT get_my_household_ids())))
  WITH CHECK (household_id = ANY(ARRAY(SELECT get_my_household_ids())));

-- ---------------------------------------------------------------------------
-- RLS policies — providers
-- ---------------------------------------------------------------------------

CREATE POLICY "providers: household members full access"
  ON providers FOR ALL
  USING     (household_id = ANY(ARRAY(SELECT get_my_household_ids())))
  WITH CHECK (household_id = ANY(ARRAY(SELECT get_my_household_ids())));
