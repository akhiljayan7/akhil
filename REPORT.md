# Editorial, Accessibility, Alignment & Link Quality Report (`akhiltj.in`)

## Summary
Completed a phased audit and cleanup of **`akhiltj.in`** across branch `editorial-audit-cleanup`:
- **Removed non-editorial clutter behind `src/lib/feature-flags.ts` (`false`):** Commercial ad/sponsor slots, AdSense injection, affiliate blocks, paid CV review upsells, homepage job search & job links, duplicate `"Focus areas"`, footer `"Admin"` link, bare weather text (`"Snow"`), and raw `.ogg` filename credits on `/disclosures`. Deleted the `"Test"` database listing (`/careers/jobs/test-9wgb`) and deactivated the `"Trending"` / `exchange4media.com` test ad row.
- **Dedicated Job Board (`/careers/jobs`):** Consolidated navigation to **Portfolio**, **Jobs**, **CV and letter tools**, and **Contact**; redirected `/careers` to `/careers/jobs`; rewrote page title (`Heritage jobs | Akhil T J`), heading (`Heritage jobs`), sentence-case filters, aligned single `"List"` view, clear result counts (`Showing N job(s)`), `"22 January 2027"` human date formatting, and explicit non-Apply labelling if a listing links to a search engine/board instead of an employer posting.
- **Consistent Branding, Links & Structured Data:** Enforced `"Akhil T J"` on screen with full name kept in footer copyright, page metadata, and Schema.org `Person` JSON-LD (with `alumniOf` added from existing facts); eliminated middle-dot/arrow link clutter; added a visible `#contact` section with `akhiltj03@gmail.com` on both `/` and `/portfolio`; added `/acknowledgements` with font, icon, image, and Wikimedia Commons credits; and fixed `/portfolio` so every page has strictly one `<h1>` element and `max-w-[75ch]` left-aligned text width.

## Verification Summary
- **Lint & Typecheck:** Checked after fixes with zero ESLint or TypeScript errors.
- **Unit Tests:** All 9 test suites (47 tests) pass cleanly.
- **Route, Meta, Heading & Anchor Verification:** Verified HTTP codes, unique `<title>`, `<meta name="description">`, single `<h1>`, and `#main-content`, `#vazhachal`, `#assf-manuscripts`, `#exhibitions`, and `#contact` anchors across all public pages, plus `/careers/jobs/test-9wgb` returning 404.
- **Responsive Viewport Verification (`360px`, `390px`, `768px`, `1024px`, `1440px`):** Checked desktop, tablet, and mobile viewports with zero horizontal overflow, clean left alignment, and zero text run-together across badges/headings.

## Deliverables Created
- `AUDIT.md` — Detailed issue table and sourced answers for `"Museum and heritage quiz"`.
- `CHANGES.md` — Complete summary of code & database edits grouped by phase.
- `OWNER_TODO.md` — Decisions, photography replacements, and fact confirmations needed from Akhil T J.
- `REPORT.md` — This final report.

## Out of Scope Notes
The following items were left unchanged per project rules (*Out of scope: colours, fonts, visual style, animation, the loading screen, header behaviour, and layout redesign*):
1. **Fixed Floating Header vs Scrolled Content:** `SiteHeader` stays fixed over the viewport top; on shorter laptop viewports while scrolling midway down a page, content scrolls behind the translucent header pill rather than below a solid opaque sticky bar.
2. **Bottom-Left Floating Audio & Weather Controls on Narrow Screens (`360px`–`390px`):** The fixed music disk, `"Background effect: ..."` dock, and floating `"Contact"` pill sit pinned at the bottom corners; on narrow screens with cards scrolled down near the viewport bottom, they can overlap card bottoms before reaching the footer (`pb-24` provides footer clearance).
3. **Typography, Colours & Animations:** `.colourful-card` glass styling, 4 color palettes (`Monsoon Emerald`, `Terracotta Gallery`, `Winter Archive`, `Kerala Twilight`), ambient particle canvas animations, and font families remain unchanged.
4. **Admin Portal (`/admin/login`, `/admin/dashboard`):** Kept untouched outside public editorial copy, apart from hiding the public footer link to `/admin/login`.
5. **External Server Bot/Method Blocks:** Automated HTTP `HEAD` requests to `linkedin.com`, `iiconservation.org`, and `whc.unesco.org` returned HTTP `405`/`403` bot-protection responses despite valid URLs; listed in `OWNER_TODO.md` for manual browser check.
