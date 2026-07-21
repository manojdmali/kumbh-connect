
# Nashik Mahakumbh — Citizen Portal POC

A bold, heritage-inspired multi-screen POC covering the Citizen Web Portal, KumbhDoot AI Assistant, Admin CMS + MIS, and Mobile app views. All 23 screens use realistic mock data. KumbhDoot is a real working chatbot (text + voice) powered by Lovable AI, with trilingual support.

## Design direction

- **Aesthetic:** Sacred meets civic-tech. Deep indigo night sky + saffron/marigold accents + temple-brass gold + off-white parchment. Subtle mandala/Godavari-river motifs, not kitsch.
- **Typography:** A serif display (English) paired with a Devanagari-optimized face for मराठी / हिन्दी (e.g. Tiro Devanagari Marathi + Inter body). Registered via a `<link>` in `__root.tsx` per the stack rules.
- **Motion:** Scroll-driven parallax on Heritage Hub, gentle marigold/diya particle drift on hero, respectful — no confetti/AI-slop.
- **Semantic tokens only** — new palette added in `src/styles.css` (`--saffron`, `--indigo-night`, `--brass`, `--parchment`, `--river`, gradients + shadows).

## Screens & routes

Citizen Web Portal
```text
/                         01 Home / immersive hero
/heritage                 02 Heritage Hub (scroll narrative)
/mr, /hi (lang switcher)  03 Marathi view (i18n across site)
/snan-calendar            04 Snan dates + muhurat
/facilities               05 Facilities & GIS map
/routes                   06 Route & parking guidance
/darshan                  07 Virtual Darshan
/booking                  08 Booking / secure redirect
/lost-found               09 Lost & Found
/alerts                   10 Alerts & advisories
/sos                      11 Emergency / SOS
(global)                  12 Accessibility toolbar (floating)
/search                   13 Global search
/media                    14 News & media gallery
/departments              15 Departments & notices
/faq                      16 FAQ + feedback
```

KumbhDoot AI (real, working)
```text
/kumbhdoot                17 Marathi voice query screen
/kumbhdoot/map            18 Deep-link to Facilities map from chat
```

Admin CMS & MIS (mock, visually complete)
```text
/admin/cms                19 Workflow states (draft→review→published)
/admin/roles              20 Role-based view (Admin/Editor/Dept-Officer/Viewer)
/admin/mis                21 Real-time KPI dashboard (animated mock feeds)
```

Mobile app (rendered inside a phone frame on desktop)
```text
/mobile                   22 Mobile home
/mobile/kumbhdoot         23 Mobile KumbhDoot voice + SOS
```

## KumbhDoot chatbot (the one real feature)

- **Provider:** Lovable AI Gateway via AI SDK (`streamText`) — no external keys.
- **Model:** `google/gemini-3-flash-preview` (multimodal, strong Marathi/Hindi).
- **Server route:** `src/routes/api/chat.ts` with `toUIMessageStreamResponse`.
- **System prompt:** KumbhDoot persona — Nashik Kumbh guide, answers in the user's language (detects mr/hi/en), grounded on mock Kumbh knowledge (snan dates, ghats, parking, SOS, facilities).
- **Voice input:** Browser `MediaRecorder` → server route `/api/transcribe` → Lovable AI `openai/gpt-4o-mini-transcribe` (auto-detects Marathi/Hindi).
- **Voice output (Marathi TTS):** `/api/tts` → `google/gemini-2.5-flash-tts` for spoken replies.
- **Tool call (screen 18):** `open_facility_on_map` — assistant returns a deep-link card that navigates to `/facilities?focus=<id>`.
- **UI:** AI Elements (`Conversation`, `Message`, `MessageResponse`, `PromptInput`, `Shimmer`, `Tool`) with a custom KumbhDoot brand mark (generated), not the Sparkles icon.
- **No persistence** for this POC — single conversation per session.

## i18n

- Lightweight in-repo dictionary at `src/i18n/{en,mr,hi}.ts` + a `useT()` hook & `<LangSwitcher />` in the header.
- Language stored in `localStorage`, read inside `useEffect` (hydration-safe).
- Screens 1, 2, 3, 4, 17, 22 fully translated; other screens carry translated nav + headings with lorem-style body in the two secondary languages (POC scope).

## Mock data

Static TS modules under `src/data/` — `snanDates.ts`, `facilities.ts` (with lat/lng), `alerts.ts`, `lostFound.ts`, `departments.ts`, `news.ts`, `faq.ts`, `kpis.ts`, `cmsWorkflow.ts`, `roles.ts`. KumbhDoot's system prompt is fed a compact JSON summary of this data so answers stay grounded.

## Map

Static illustrated GIS map (SVG of Ramkund / Trimbakeshwar area with numbered facility pins) — no Mapbox/Leaflet needed, keeps the POC light and works offline in demos. Pins are clickable and deep-linkable from KumbhDoot.

## Accessibility toolbar (screen 12)

Floating FAB opening a panel: font size +/−, high-contrast, dyslexia font, reduce motion, language switch, read-aloud toggle. Persisted in `localStorage`, applied via a `<html data-a11y-*>` attribute + CSS.

## Emergency / SOS

`/sos` and mobile screen 23: big red button, one-tap tel: links to control room + fire + medical + police, "Share my location" (browser geolocation, no backend), nearest help-desk from mock facilities. KumbhDoot has an SOS intent shortcut.

## Admin CMS + MIS (visual only)

Realistic Kanban (Draft / In Review / Approved / Published) with mock notices, role switcher chip that filters visible actions, and a KPI dashboard with animated counters + Recharts (footfall, ghats occupancy, lost&found status, SOS tickets, sentiment). Uses `setInterval` to jiggle numbers so it *feels* real-time.

## Head metadata

`__root.tsx` gets a real title/description ("Nashik Mahakumbh 2027 — Official Citizen Portal") + og tags. Each major route defines its own `head()` with unique title/description + og:title/description. A single hero image is generated for og:image on the home leaf.

## Technical notes

- Stack: existing TanStack Start template — no framework changes.
- Server functions vs routes: `api/chat.ts`, `api/transcribe.ts`, `api/tts.ts` are server routes (raw streaming/binary). No DB.
- Env: `LOVABLE_API_KEY` auto-provisioned via `ai_gateway--create`; used only server-side.
- No Supabase / auth / persistence (visual POC per your choice).
- New deps: `ai`, `@ai-sdk/react`, `@ai-sdk/openai-compatible`, `zod`, `recharts`, AI Elements primitives (conversation, message, prompt-input, shimmer, tool).
- Generated images: hero (Godavari + diyas at dusk), Heritage Hub section imagery (5), KumbhDoot mascot mark, og:image, mobile-home cover.

## Out of scope (call out for user)

- Real bookings, real GIS/Mapbox, real login, real payment redirect, real CMS persistence, push notifications, PWA install. All are mocked visually.
- Full translations for every long-form body across all 16 portal screens — headings + primary CTAs + hero copy are translated; secondary body is stubbed in mr/hi.

## Build order (single build)

1. Design tokens + fonts + i18n scaffolding + lang switcher + accessibility toolbar shell.
2. `__root.tsx` chrome (header, footer, lang switcher, a11y FAB) + head metadata.
3. Home (01), Heritage Hub (02), Marathi view wiring (03).
4. Snan Calendar (04), Facilities + SVG map (05), Routes (06), Virtual Darshan (07), Booking (08).
5. Lost & Found (09), Alerts (10), SOS (11), Search (13), Media (14), Departments (15), FAQ (16).
6. KumbhDoot server routes (chat/transcribe/tts) + AI Elements UI (17) + map deep-link tool (18).
7. Admin CMS (19), Roles (20), MIS dashboard (21).
8. Mobile home (22) + Mobile KumbhDoot (23) inside a phone frame.
9. Generate images, wire og:image, final polish pass.

Approve to build.
