# Owner Decisions & Fact Confirmations Required (`OWNER_TODO.md`)

1. **Test Listing & Trending Ad Removed from Supabase:**
   - The placeholder job record `"Test"` (`slug: test-9wgb`, `id: 4388b1e2-ed09-4e9d-82fa-b6c35891c0aa`) linking to an Indeed search URL was deleted from `public.vacancies`. Do not restore it; publish real roles with direct employer application URLs when ready.
   - Sample ad record `"Trending"` (`id: 378f0bb1-4760-493a-9abd-ab3dd5b9f2fa`, linking to `exchange4media.com`) was disabled (`is_active = false`). Confirm if you want it permanently deleted.

2. **Photography Replacement for Studio Visuals (Currently AI-Generated Placeholders):**
   - Replace these temporary AI-generated visual assets with your own verified fieldwork, exhibition, and museum photographs (with photographer name, date, place, and one-sentence caption):
     - `public/images/hero-vazhachal-rainforest.jpg` (Vazhachal Forest Museum visual)
     - `public/images/conservation-manuscripts-studio.jpg` (Manuscript & pigment conservation visual)
     - `public/images/heritage-museum-gallery.jpg` (Exhibition gallery visual)
     - `public/images/kerala-monsoon-courtyard.jpg` (Field photography placeholder card on `/portfolio`)

3. **Background Audio Player Purpose (`HeritageAudioPlayer`):**
   - Confirm whether you wish to keep the bottom-left floating Kerala heritage audio disk active across all pages, or disable it behind a feature flag. Credits are now listed on `/acknowledgements`.

4. **Short "About" Paragraph for Homepage (`/`):**
   - Provide 2–3 sentences written in your own words if you want a dedicated "About" paragraph on the homepage (none was invented).

5. **Portfolio Project Photo Captions:**
   - For each project (*Vazhachal Forest Museum*, *Evolution of Early Human Technology and Culture*, *Uṭuppum Uṭalum*, *Crafting the Ideas of University Museum*, *@museoexplorer.in*), provide an original photograph plus role, year, place, and one-sentence photo caption if you want individual project images shown.

6. **Job Search Filter wording — `"Material"` (`Keywords, institution or material`):**
   - Confirm what `"material"` refers to for job seekers here (for example: *conservation specialty / collection medium* such as manuscripts, paper, metals, textiles) so the label can be clarified further if helpful.

7. **Public Job Submissions & Moderation Workflow (`/careers/employers`):**
   - Confirm whether public/external employer submissions via `/careers/employers` should stay open, and confirm your step-by-step moderation & verification checklist so `/disclosures` and `/careers/employers` can state exact review timelines and checks.

8. **Rolling Deadlines & Link Policy on `/careers/jobs`:**
   - Confirm whether `"Rolling deadline"` entries without a closing date should be permitted on `/careers/jobs`, and confirm that only direct official institution posting URLs (never search result pages like Indeed location searches) should be accepted when publishing jobs.

9. **Confirmation Without Speculative Changes (Verify Directly):**
   - **Location line:** Confirm `"Thrissur, Kerala, India"` is how you want your current location displayed.
   - **Email address:** Confirm `akhiltj03@gmail.com` is the single public contact email to display across all pages.
   - **ICOM membership & wording:** Confirm Individual Member dates (`February 2025 to present`) and 27th ICOM General Conference Dubai attendance phrasing comply with your preferences and ICOM Graphics Standards.
   - **MA Museology credential:** Confirm `"MA Museology, 6th position"` (Sree Sankaracharya University of Sanskrit, Kalady, June 2024 to April 2026) wording.
   - **Institution abbreviations & dates:** Confirm full names of **Acharya Shanti Sagar Foundation (ASSF)**, **Deccan College Archaeology Museum**, and **PAMA Institute for the Advancement of Transdisciplinary Archaeological Sciences (PAMA)**, plus ASSF manuscript showcase details (`verificationStatus: placeholder_needs_confirmation`).
   - **`/careers` redirect:** `/careers` currently redirects to `/careers/jobs` because it repeated jobs & builder links. Confirm if you prefer the permanent redirect cleanly or want distinct content there later.
   - **External link manual browser verification:** In automated HEAD checks, LinkedIn (`HTTP 405`), IIC (`HTTP 403`), and UNESCO WHC (`HTTP 403`) returned bot/method restrictions; please confirm those links open normally in your browser.
