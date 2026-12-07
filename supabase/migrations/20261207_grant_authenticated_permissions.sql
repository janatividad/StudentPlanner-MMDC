-- Hotfix Migration: Grant table privileges to the authenticated role
-- Required in Supabase projects where default public table grants are restricted.
-- Row Level Security (RLS) still restricts each user to only their own records.

GRANT USAGE ON SCHEMA public TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.assignments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.subjects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.pages TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.links TO authenticated;
