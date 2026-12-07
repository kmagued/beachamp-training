-- ═══════════════════════════════════════════════════════════════
-- Coach active flag (2026-12-08)
--   is_coach_active switches someone off as a coach without touching
--   their account (is_active). For a player or admin who coaches,
--   is_active is their whole account, so there was no way to stop
--   offering them for private sessions. Inactive coaches aren't offered
--   for private sessions.
--
--   Safe to apply ahead of the code: every coach starts active, and
--   today's code ignores the column.
-- ═══════════════════════════════════════════════════════════════

ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_coach_active BOOLEAN NOT NULL DEFAULT TRUE;

-- Protected like coach access itself: only an admin or the server
-- (service role, no signed-in user) changes it, so a coach can't switch
-- themselves back on
CREATE OR REPLACE FUNCTION guard_profile_access_columns()
RETURNS TRIGGER AS $$
BEGIN
  IF (NEW.role IS DISTINCT FROM OLD.role
      OR NEW.is_coach IS DISTINCT FROM OLD.is_coach
      OR NEW.is_coach_active IS DISTINCT FROM OLD.is_coach_active
      OR NEW.is_player IS DISTINCT FROM OLD.is_player
      OR NEW.is_active IS DISTINCT FROM OLD.is_active)
     -- A signed-in user who isn't an admin; the service role has no auth.uid()
     AND auth.uid() IS NOT NULL
     AND auth_role() IS DISTINCT FROM 'admin' THEN
    RAISE EXCEPTION 'Only an admin can change role, coach or player access, or active status'
      USING ERRCODE = 'insufficient_privilege';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;
