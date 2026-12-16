-- ==============================================================================
-- Migration 0008: Revoke Public/Anon Execute Grants on SECURITY DEFINER Triggers
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- ==============================================================================

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.prevent_role_self_escalation() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.upgrade_candidate_to_employer(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.upgrade_candidate_to_employer(text) TO authenticated;
