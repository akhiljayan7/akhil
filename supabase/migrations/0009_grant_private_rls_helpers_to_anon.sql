-- ==============================================================================
-- Migration 0009: Allow anon role to evaluate safe boolean RLS role helpers
-- (returns false when auth.uid() IS NULL so public OR admin RLS clauses work)
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- ==============================================================================

GRANT USAGE ON SCHEMA private TO anon;
GRANT EXECUTE ON FUNCTION private.current_user_role() TO anon;
GRANT EXECUTE ON FUNCTION private.is_moderator_or_above() TO anon;
GRANT EXECUTE ON FUNCTION private.is_admin_or_above() TO anon;
GRANT EXECUTE ON FUNCTION private.is_super_admin() TO anon;
