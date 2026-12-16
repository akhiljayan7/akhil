-- ==============================================================================
-- Migration 0007: Support Video / Trending Ad Slots & Homepage Inline Placements
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- ==============================================================================

ALTER TABLE public.advertisements
  ADD COLUMN IF NOT EXISTS video_url text;

ALTER TABLE public.advertisements
  DROP CONSTRAINT IF EXISTS advertisements_placement_check;

ALTER TABLE public.advertisements
  ADD CONSTRAINT advertisements_placement_check CHECK (
    placement IN (
      'home_inline',
      'trending_video',
      'careers_top_banner',
      'jobs_sidebar',
      'jobs_in_feed',
      'resources_inline',
      'builder_footer'
    )
  );
