# 012 control inventory (before redesign)

Check each line again after the rebuild (criterion 6). Paths are under `apps/mobile/`. Line numbers are as of branch `feat/012-colour-redesign` before any screen change.
Short names: App = `App.tsx`; Welcome, Home, Templates, Ai, Wizard, Dash, Credits, Profile, Share = `src/screens/*`; Anim, Frame = `src/components/*`.

## App shell (App.tsx)
State passed to screens: `authUser, locale, darkMode, activeTab, stackScreen, wizardStartStep, selectedVariant, activeEvent, publishedEvents`.

- [ ] Web only: whole session restored from and saved to localStorage `dawatlink_mobile_session_v1` (App:28-51, 84-112)
- [ ] No `authUser` shows Welcome (App:125-130)
- [ ] Tab bar: Home / Templates / Credits / Profile set `activeTab`; labels follow locale (App:259-295)
- [ ] Status bar and safe area follow dark mode (dark mode is removed by the spec) (App:116-123)

### Props per screen
| Screen | Props from App | Line |
|---|---|---|
| Welcome | `locale`, `onChangeLocale`=setLocale, `onSignedIn`=setAuthUser | 126-130 |
| Wizard | `initialStep`, `initialVariant`, `locale`, `onChangeLocale`, `onStepChange` (stores step), `onCancel` (step=1, tabs), `onOpenAiStudio`, `onPublished` (sets activeEvent, puts event first in publishedEvents, opens Share) | 132-160 |
| Ai | `onBack` (tabs), `onUseFrame` (sets variant, opens Wizard at step 3) | 162-169 |
| Dash | `activeSlug`, `activeTitle` (hostNamesEn or titleEn), `locale`, `onBack`, `onUnlockAll` (Credits tab) | 171-180 |
| Share | `slug`, `hostNamesBn` (falls back to En), `locale`, `onBack` | 182-187 |
| Home | `hostName`, `publishedEvents`, `locale`, `onChangeLocale`, `darkMode`, `onToggleDarkMode`, `onOpenDashboard`, `onOpenCredits` (unused by Home), `onOpenProfile`, `onOpenCreateWizard` (step 1), `onOpenShareSheet` | 192-223 |
| Templates | `locale`, `darkMode`, `onOpenAiStudio`, `onUploadOwn` (Wizard step 3), `onSelectTemplate` (sets variant, Wizard step 1) | 226-239 |
| Credits | `locale`, `darkMode` | 241 |
| Profile | `hostName`, `hostEmail`, `locale`, `darkMode`, `onOpenCredits`, `onSignOut` (clears user, tabs, home, step 1) | 243-255 |

## Welcome / sign in (src/screens/WelcomeSignInScreen.tsx)
- [ ] EN / বাংলা segmented buttons set locale (199-210)
- [ ] Hero card with sample invitation frame (display only) (215-237)
- [ ] Login tab / Sign Up tab: set `mode`, clear error (243-264)
- [ ] Full Name input, sign up only, focus highlight (286-302)
- [ ] Email input: no autocapitalise, email keyboard, focus highlight (304-318)
- [ ] Password input, secure, focus highlight (320-332)
- [ ] Show/hide password button with accessibility label (333-339)
- [ ] Error box: bad email, password under 6, missing name, wrong password, Google failure (342-346; logic 66-111, 165-177)
- [ ] Submit button, disabled and "Please wait..." while loading (348-364). Sign up: `supabase.auth.signUp`, stores account in memory and localStorage `dawatlink_acc_<email>`, `onSignedIn` (89-104). Login: checks stored account then `signInWithPassword`; on failure auto `signUp`; any error still signs in (107-148)
- [ ] Continue with Google: `supabase.auth.signInWithOAuth`, redirect to origin on web (373-376; 153-181)
- [ ] Terms and Privacy text, not a link (378-380)

## Home (src/screens/HomeScreen.tsx)
- [ ] On mount and when published count changes: GET `/api/v1/public/demo-events`, merged with local events by slug (58-92)
- [ ] Greeting and host name (105-108)
- [ ] Language toggle (111-121)
- [ ] Dark / light toggle (122-135) (removed by the spec)
- [ ] Avatar with initials opens Profile tab (136-138)
- [ ] KPIs: total attending heads, number of events (143-152)
- [ ] Create New Invitation button opens Wizard step 1 (155-157)
- [ ] Empty state, bilingual (164-174)
- [ ] Per event: card thumbnail, Published pill, title by locale, `dawat.link/i/<slug>`, ceremony count, attending and RSVP counts (177-219)
- [ ] Per event: Dashboard button (221-223)
- [ ] Per event: Share button (224-226)

## Templates tab (src/screens/TemplatesScreen.tsx)
- [ ] Upload Own button calls `onUploadOwn` (165-167)
- [ ] Category pills All / Wedding / Holud / Birthday / Aqeeqah filter the grid; Birthday matches blush variant (171-187; 151-158)
- [ ] AI banner Try button opens AI studio (198-200)
- [ ] Cover Page / Inside Card toggle for all thumbnails (204-229)
- [ ] Grid of 12 templates with Free/Premium badge, title, subtitle; tap calls `onSelectTemplate(variant)` only, `templateId` is not passed on (232-252)

## AI studio (src/screens/AiStudioScreen.tsx) - local state only, no API
- [ ] Back (39-41)
- [ ] Credits pill, local count starting at 6 (43-45)
- [ ] "+ Ref Photo" link shows an alert only (52-61)
- [ ] Prompt multiline input (64-69)
- [ ] 4 style chips set chip and frame variant (73-87)
- [ ] Preview canvas with sample text layer and watermark banner (91-126)
- [ ] Scrim On/Off toggle (130-137)
- [ ] Tone Dark/Light toggle (138-143)
- [ ] Free Preview / Unlock HD toggles watermark (144-151)
- [ ] Regenerate: minus 1 credit (if above 0), alert (156-164)
- [ ] Use This Frame calls `onUseFrame(variant)` (165-170)

## Wizard (src/screens/CreateEventWizard.tsx)

### All steps
- [ ] Back: step 1 cancels, otherwise previous step (435-437; 417-420)
- [ ] Step title by locale (438-454)
- [ ] Language toggle (456-465)
- [ ] Step pill `n/4`, "Saved" on step 3; 4-segment progress bar (466-486)
- [ ] Every step change calls `onStepChange` (234-237). Entered data is lost when the wizard closes

### Step 1: event and ceremonies
- [ ] 7 category pills: set category, default variant, reset ceremonies to the first (494-505; 404-409)
- [ ] Info box "Standard: Up to 4" (508-519)
- [ ] Ceremony cards toggle selection, at least one stays; badge and description (521-557; 411-415)
- [ ] Footer "Continue: Choose Template" (1405-1409)

### Step 2: design
- [ ] Source pills Templates / AI Studio / Upload Own; Upload Own also turns on hide-text (565-590)
- [ ] Cover Page / Inside Card toggle (594-629)
- [ ] 12 template cards: set variant, templateId and animation style; show entered names/date/venue; "Selected" mark (631-675)
- [ ] "Preview Selected" opens animation modal (681-693)
- [ ] Animation theme grid with image and Free/Premium badge: sets `animStyle` and opens modal (696-786)
- [ ] AI source: "Open AI Studio Generator" (798-800)
- [ ] Upload source: Switch "Hide text overlay" (811-816). No file upload control exists here, and the value is read nowhere
- [ ] Footer "Continue: Enter Names & Details" (1411-1415)

### Step 3: details
- [ ] English / বাংলা tabs pick which language the fields edit (826-843)
- [ ] "AI Translate" shows an alert only (845-852)
- [ ] Wedding/holud: groom name, groom parents inputs (863-875)
- [ ] Wedding/holud: groom photo Upload / Change / Remove, with thumbnail (877-901)
- [ ] Wedding/holud: bride name, bride parents inputs (908-920)
- [ ] Wedding/holud: bride photo Upload / Change / Remove (922-951)
- [ ] Wedding/holud: event title input (955-960)
- [ ] Other categories: honoree (label by category), event title, host/parents inputs (964-983; 422-429)
- [ ] Other categories: celebration photo Upload / Change / Remove (985-1015)
- [ ] Photo picker: web file input to data URL; native shows an alert only (371-389)
- [ ] Date, Time inputs (free text) (1029-1038)
- [ ] Religious header input with placeholder (1040-1048)
- [ ] Venue, Landmark inputs (1050-1054)
- [ ] Google Maps link input with Valid/Invalid bar (1056-1067; 395)
- [ ] Background music Preview/Stop button (label only, no audio) (1070-1081)
- [ ] Footer "Next: Preview & Publish": fills slug if empty (1417-1429; 210-221)

### Step 4: preview and publish
- [ ] Summary card: thumbnail, names, ceremony count, venue (1088-1114)
- [ ] Cover Page / Inside Card toggle (1118-1152). Note: with `allowFlip` the big card ignores later changes (Frame:280-281)
- [ ] "Animate" opens modal (1153-1168)
- [ ] Large card preview from entered data with fallbacks; tap flips cover/inside (1171-1215)
- [ ] Slug input, spaces to hyphens, lowercase; status Enter slug / Invalid / Reserved / Available, format check only, no API (1219-1244; 396-402)
- [ ] Selectable shareable link `WEB_SITE_ORIGIN/e/<slug>?tpl=..&lang=..` (1246-1272; 281-311)
- [ ] "Copy Guest Link": POST `/api/v1/public/demo-publish`, then clipboard (web) or `Share.share`; "Link Copied!" for 2.5 s (1274-1297; 313-360)
- [ ] "Open": demo-publish, then `window.open` / `Linking.openURL` (1298-1313)
- [ ] Card Language English / বাংলা sets `?lang=` (1319-1349)
- [ ] Note that slug locks on publish; "Ready to Go Live" checklist (1351-1372)
- [ ] Footer "Preview Invitation Card": sets slug, demo-publish, opens link (1433-1455)
- [ ] Footer "Publish Invitation Live": with a session, `dawatApi.createEvent`, `upsertSubEvents` (one sub-event, start now + 7 days), `publishEvent`; then always demo-publish; then `onPublished` (1456-1554)

## Animation preview modal (src/components/AnimatedCardPreviewModal.tsx; used by Wizard 1377-1401)
Props: `visible, animStyle, groomName, brideName, eventTitle, dateText, timeText, venueText, mapsUrl?, onClose`.
- [ ] Close button and system back (335, 341-343)
- [ ] Envelope/gate scene per theme with pulsing seal or "tap the seal" hint; tap opens (346-508; 274-287)
- [ ] Opened scene: scrolling card with staged reveal, drifting cloud and particle, date, venue, maps URL text (509-662; 289-323)
- [ ] "Get Directions" and "Add to Calendar" are drawn but not pressable (653-660)
- [ ] "Replay Envelope Animation" (663-668); closing resets (275-278)

## Card frame (src/components/DecorativeCardFrame.tsx)
- [ ] Only interaction: tap to flip when `allowFlip` (280-281, 317-323)

## Share (src/screens/ShareSheetScreen.tsx)
Links use `/i/<slug>`, not the wizard's `/e/<slug>`. Tokens are hard-coded and local.
- [ ] Back (141-143); "Signature" pill (145-147)
- [ ] Toast for 2.8 s (150-154; 48-51)
- [ ] Selectable live link (160-162)
- [ ] "Open Live Invitation Card" (164-169)
- [ ] Banner Copy (170-175). `copyLink`: web clipboard with textarea fallback; native `Share.share` (61-97)
- [ ] WhatsApp (181-183): web copies Bangla invite text and opens `wa.me`; native `whatsapp://send`, fallback `wa.me` (99-126)
- [ ] Messenger (184-189): web copies and opens messenger.com; native `Share.share` (110-114, 128-131)
- [ ] SMS Link (190-192): web copies and sets `sms:?body=`; native `Linking` `sms:`, fallback share (115-119, 132-134)
- [ ] Channel buttons use the personalized URL when a guest name is typed (100)
- [ ] Story card row (code 4829) with Open: `/i/<slug>/qr` (197-219)
- [ ] All Guests link Copy (232-245)
- [ ] Family link `?g=<token>` Copy (248-262)
- [ ] Rotate family token button: new random token, toast, local only (263-271)
- [ ] VIP link Copy (275-287)
- [ ] Guest name input, max 40 (296-301)
- [ ] Personalized link Copy `?to=<name>` (302-307) and hint text (309-313)
- [ ] Print / venue board QR "PDF" opens `/i/<slug>/qr` (317-327)

## Dashboard (src/screens/DashboardScreen.tsx)
- [ ] GET `/api/v1/public/demo-events/<slug>/rsvps`; sample rows stay if empty or failed (34-51, 64-94)
- [ ] Back (159-161); title and "Live Catering Sync" (162-165)
- [ ] CSV button shows an alert only (166-173)
- [ ] KPIs RSVPs, Total Plates, Declined (mostly fixed numbers) (178-191)
- [ ] Catering breakdown by ceremony (fixed) (194-212)
- [ ] Search by name or phone (216-221; 106-110)
- [ ] "+ Manual" opens sheet (222-227)
- [ ] Guest cards with Attending / Host Manual badge and meta (231-251)
- [ ] Wish Public/Hidden toggle, local only (253-264; 112-116)
- [ ] Redacted free-tier card with "Unlock All" (269-278)

### Add guest sheet
- [ ] Slide-up modal; system back closes (282-287)
- [ ] Close button (303-308)
- [ ] Guest name input (312-316); phone input, phone pad (324-329)
- [ ] Walima attending toggle (333-350)
- [ ] Adults minus/plus, 1 to 15 (357-369); Kids minus/plus, 0 to 15 (376-388)
- [ ] Holud attending toggle (396-415)
- [ ] Save (shows plate count): ignores empty name; POST the same rsvps URL; adds row; closes; clears phone but not name (417-421; 118-153)

## Credits / plans (src/screens/CreditsScreen.tsx)
`handleNativeIap` = confirm alert with Cancel/Confirm, then adds to local balance (20-28). The spec replaces this screen with Plans.
- [ ] Balance pill, local, starts at 6 (35-37)
- [ ] Standard pass purchase, plus 6 (62-67)
- [ ] Upgrade to Signature, plus 12 (90-95)
- [ ] Add Pack 5 credits (103-108), 15 credits (114-119)
- [ ] Footer note about store billing (123-125)

## Profile (src/screens/ProfileScreen.tsx)
- [ ] Name, email, language label, credits shown as fixed 6 (50-57)
- [ ] Passes card "open credits" button calls `onOpenCredits` (66-68)
- [ ] Sign Out calls `onSignOut`; no `supabase.auth.signOut` (71-76)
- [ ] Delete Account: confirm alert with Cancel / Confirm Delete; Confirm does nothing, `dawatApi.deleteMyAccount` is not called (78-80; 35-44)
- [ ] `handleNativeIap` alert is defined but no control calls it (28-33)

## Not wired to any screen
- `dawatApi` methods other than createEvent, upsertSubEvents, publishEvent (`src/lib/api.ts`)
- `useRsvpStatsRealtime` (`src/lib/useRsvpStatsRealtime.ts`)
