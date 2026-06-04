## Mother Codes — premium website

A mobile-first, emotionally resonant single-page experience with quiet-luxury styling, built on the warm ivory / sage / pale gold palette and elegant serif + clean sans typography from your references.

### Design system
- **Palette** (defined as oklch tokens in `src/styles.css`): warm ivory background, soft sand, muted sage, pale gold accent, warm taupe, charcoal text.
- **Type**: elegant serif for headlines (e.g. Cormorant / EB Garamond style), refined sans for body (e.g. work-sans style). Loaded via the font system.
- **Feel**: generous white space, large imagery, slow fades on scroll (restrained, no excessive motion), soft rounded corners, heirloom calm.

### Imagery
You'll provide your own photos. I'll place correctly-sized, on-brand neutral placeholders (warm taupe/sand blocks with subtle labels) at every image slot — hero, testimonials, about portrait, "what you receive" grid, final section — so you can drop in your golden-hour photos later.

### Page structure (single scrolling page, `src/routes/index.tsx` + section components)
1. **Hero** — full-bleed image, headline "Your voice is the first home your child knows.", subheadline, two buttons: *Book a Discovery Call* and *Download the Free Guide*.
2. **What is Mother Codes** — "A song your child can grow up inside." + intro copy.
3. **Why it matters** — "Some things are too important to leave unsaid." + 4 cards (Connection, Legacy, Presence, Memory).
4. **The Process** — elegant 4-step vertical timeline (Hearts Beat Wisdom → Attune to the Melody → Craft Your Sound → Record Your Voice).
5. **Listen to a Mother Code** — section with an embedded Spotify player (I'll wire in a Spotify track/playlist embed; you give me the link).
6. **Who this is for** — "You may feel called to this if…" + checklist (6 items).
7. **About Hilda** — large portrait + warm personal story.
8. **What you receive** — cards: personal song, recorded vocal, light production, instrumental version, lyric sheet, personal creative process.
9. **Testimonials** — 3 placeholder testimonials focused on emotional impact.
10. **Pricing** — "Pilot Offering", 3–4 sessions, 60–90 min, online worldwide / in person in Bali, €350–550, with discovery-call line.
11. **Free lead magnet** — "The Mother Codes Reflection Guide" + email capture form.
12. **FAQ** — accordion with the 6 questions.
13. **Final section** — full-bleed image, "Your voice is already carrying the song." + *Book Discovery Call*.
14. **Footer** — brand mark, minimal links.

### Booking + email capture (backend)
- I'll enable **Lovable Cloud** to store submissions.
- **Discovery call**: buttons open an external scheduler link in a new tab (placeholder URL you swap for your Calendly/Cal.com), plus a fallback on-site contact form (name, email, message) that saves to the database.
- **Email capture** (lead magnet): name + email saved to the database; on submit, a confirmation message and a link to the (placeholder) PDF guide you can replace later.
- All inputs validated client- and server-side with zod.

### SEO & mobile
- Route `head()` with Mother Codes title, description, and OG tags.
- Single H1, semantic sections, alt text, responsive/lazy images, fast load.
- Mobile-first: large imagery, generous spacing, smooth scrolling, minimal friction.

### Notes / things to send me later
- Spotify track or playlist link for the audio section
- Your Calendly/Cal.com scheduling link
- Your final photos and the Reflection Guide PDF

I'll point out where each placeholder lives so swapping is trivial.