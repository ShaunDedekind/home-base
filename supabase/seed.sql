-- HomeBase seed data
-- Run via: supabase db seed
-- Executed as postgres superuser — RLS is bypassed.
--
-- Seeds one development household "209a Eskdale" plus the ten canonical
-- NZ providers. No auth.users row is created here; log in once and then
-- INSERT a household_members row for your uid manually, or wire up the
-- sign-up flow.

DO $$
DECLARE
  v_household_id uuid := 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
BEGIN

  -- -------------------------------------------------------------------------
  -- Household
  -- -------------------------------------------------------------------------
  INSERT INTO households (id, name, address)
  VALUES (v_household_id, '209a Eskdale', '209a Eskdale Road, Birkenhead, Auckland 0626')
  ON CONFLICT (id) DO NOTHING;

  -- -------------------------------------------------------------------------
  -- NZ providers
  -- -------------------------------------------------------------------------
  INSERT INTO providers (household_id, name, domain, email_patterns, category, billing_cycle)
  VALUES
    (
      v_household_id,
      'Vector',
      'vector.co.nz',
      ARRAY['@vector.co.nz', 'no-reply@vector.co.nz', 'billing@vector.co.nz'],
      'utilities',
      'monthly'
    ),
    (
      v_household_id,
      'Watercare',
      'watercare.co.nz',
      ARRAY['@watercare.co.nz', 'accounts@watercare.co.nz', 'noreply@watercare.co.nz'],
      'utilities',
      'monthly'
    ),
    (
      v_household_id,
      'Mercury',
      'mercury.co.nz',
      ARRAY['@mercury.co.nz', 'help@mercury.co.nz', 'billing@mercury.co.nz'],
      'energy',
      'monthly'
    ),
    (
      v_household_id,
      'NZTA',
      'nzta.govt.nz',
      ARRAY['@nzta.govt.nz', 'noreply@nzta.govt.nz', 'reminders@nzta.govt.nz'],
      'vehicle',
      'annually'
    ),
    (
      v_household_id,
      'AA',
      'aa.co.nz',
      ARRAY['@aa.co.nz', 'membership@aa.co.nz', 'renewals@aa.co.nz'],
      'vehicle',
      'annually'
    ),
    (
      v_household_id,
      'Auckland Council',
      'aucklandcouncil.govt.nz',
      ARRAY['@aucklandcouncil.govt.nz', 'rates@aucklandcouncil.govt.nz', 'noreply@aucklandcouncil.govt.nz'],
      'rates',
      'quarterly'
    ),
    (
      v_household_id,
      'IRD',
      'ird.govt.nz',
      ARRAY['@ird.govt.nz', 'donotreply@ird.govt.nz'],
      'tax',
      'annual'
    ),
    (
      v_household_id,
      'AMI',
      'ami.co.nz',
      ARRAY['@ami.co.nz', 'info@ami.co.nz', 'renewals@ami.co.nz'],
      'insurance',
      'monthly'
    ),
    (
      v_household_id,
      'Southern Cross',
      'southerncross.co.nz',
      ARRAY['@southerncross.co.nz', 'info@southerncross.co.nz', 'membership@southerncross.co.nz'],
      'insurance',
      'monthly'
    ),
    (
      v_household_id,
      'ACC',
      'acc.co.nz',
      ARRAY['@acc.co.nz', 'info@acc.co.nz', 'levies@acc.co.nz'],
      'insurance',
      'annually'
    );

END $$;
