# KOMIK — Design Guide, PRD & Implementation Spec

**Prepared for:** Claude Opus (build agent)
**Document type:** Product Requirements Document + Design System + Technical Implementation Guide
**Source:** Reverse-engineered from 6 UI mockups (Home, Comic Detail, Library, Search, Profile, Categories)
**Platform:** iOS / Android mobile app (React Native or Flutter recommended — see §5)

---

## 1. Product Overview

**Komik** is a manga/manhwa/webtoon reading app that lets users discover, read, download, and track long-form serialized comics. It combines a Webtoon/Tapas-style discovery feed with a Kindle/Comixology-style offline library and reader.

### 1.1 Core pillars
1. **Discover** — trending, featured, genre browsing, search, recommendations.
2. **Read** — in-app chapter reader with progress tracking.
3. **Own/Store** — download chapters for offline reading; manage local storage.
4. **Track** — reading streaks, stats, library organization by status.
5. **Personalize** — theming, notification, and download preferences.

### 1.2 Target user
Genre-fluent manga/manhwa readers (isekai, murim, regression, villainess tropes suggest a webtoon-literate audience) who read serialized content daily/weekly and care about offline access on mobile data.

---

## 2. Design System

### 2.1 Theming model
The app supports both a **dark theme** (default, per Profile toggle) and a **light theme**. Treat this as ONE app with a global theme switch — not separate designs per screen. Every screen/component below must be built theme-aware using tokens, not hardcoded colors.

| Token | Dark value | Light value |
|---|---|---|
| `bg/primary` | `#0D0D0D` – `#121212` | `#FAF6F0` (warm off-white) |
| `bg/surface` | `#1A1A1A` | `#FFFFFF` |
| `bg/surface-raised` | `#232323` | `#F2ECE3` |
| `text/primary` | `#FFFFFF` | `#1A1A1A` |
| `text/secondary` | `#9A9A9A` | `#6B6B6B` |
| `accent/primary` | `#FF6A1A` (Komik orange) | `#FF6A1A` |
| `accent/on-accent` | `#FFFFFF` | `#FFFFFF` |
| `border/default` | `#2A2A2A` | `#E5DDD0` |
| `rating/star` | `#FF9900` | `#FF9900` |
| `status/success` | `#3DDC84` | `#2FAE68` |
| `status/danger` | `#FF4D4D` | `#E23A3A` |

Accent orange (`#FF6A1A`) is the single consistent brand color across both themes — used for CTAs, active nav state, badges, progress fills, and selected filter chips.

### 2.2 Typography
- **Display/Headlines** (screen titles, "FEATURED TODAY", "MY LIBRARY"): Bold, uppercase, tight tracking, ~13–15sp for section labels, ~22–26sp for titles like "SOLO LEVELING: REBORN".
- **Body**: Regular weight, 14–15sp, 1.4 line height.
- **Captions/meta** (ratings, chapter counts, timestamps): 11–12sp, `text/secondary`.
- Recommend a single geometric sans-serif (e.g., Inter, Poppins, or a Manrope-style font) for a clean modern comics-app feel, with a heavier weight (700/800) reserved for section headers and titles.

### 2.3 Spacing & grid
- Base unit: **4px**. Standard paddings: 16px screen margins, 12px inter-card gutter, 8px internal card padding.
- Card corner radius: **12–16px** (slightly larger, 20px, for hero/featured banner and profile avatar container).
- Bottom tab bar height: ~56–64px + safe area.

### 2.4 Core components

| Component | Used on | Key states/props |
|---|---|---|
| **Bottom Tab Bar** | All screens | 4 tabs: Home, Search, Library, Profile. Icon + label. Active = accent orange (icon+label+top indicator dot); inactive = `text/secondary`. |
| **Hero/Featured Card** | Home | Full-bleed image, gradient scrim bottom-up, badge chip ("HOT RELEASE"), title, meta line (chapter · genre · reader count), carousel dot indicator, orange border/glow treatment. |
| **Comic Cover Card (grid)** | Home shelves, Library, Search results, Categories | Poster-ratio cover image, corner chapter badge ("CH. 120"), title (1–2 lines truncated), star rating row. |
| **Continue-Reading Card** | Home, Library | Thumbnail + title + inline progress bar + play/pause control; horizontal layout distinct from grid cards. |
| **Genre Chip / Filter Pill** | Search, Categories | Rounded-full pill, outlined default, filled accent when selected (e.g., "Action" active in Search). |
| **Popular Search Row** | Search | Rank number, query text, trend icon (↗) or bracket icon for "new". |
| **Category Tile** | Categories | Large image tile, dark gradient scrim, bold title, title count subtitle. |
| **Stat Block** | Profile | 3-up grid: big number (accent color) + small caption label, bordered container. |
| **Settings Toggle Row** | Profile | Leading icon, label, trailing switch (accent when on). |
| **Chapter List Row** | Comic Detail | Chapter number badge, title, relative timestamp, trailing download icon (cloud = not downloaded, checkmark/solid = downloaded). |
| **Primary Button** | Comic Detail, onboarding, etc. | Filled accent orange, icon+label, full or half width ("READ NOW"). |
| **Secondary/Outline Button** | Comic Detail | Accent-outlined, transparent fill ("ALL CHS" with download icon). |
| **Storage Meter** | Library | Horizontal bar, filled portion = used storage, label showing "X GB / Y GB Free". |
| **Tier/Membership Badge** | Profile | Outlined pill, accent border+text ("GOLD TIER"). |
| **Hashtag Chip** | Categories | Small outlined pill, accent text, "#" prefix. |

### 2.5 Iconography
Simple line icons (not filled), 24px default, matching stroke width across the set: search (magnifying glass), bookmark (ribbon), back (chevron/arrow), download (cloud + arrow / tray), bell (notifications, shown with slash when muted), moon (dark theme), wifi, trash, filter/sliders.

### 2.6 Imagery guidelines
- Comic covers: 2:3 poster aspect ratio, rounded corners, always with subtle 1px border in dark mode to separate from black background.
- Hero banners: 16:9 or wider, must support gradient scrim for text legibility regardless of art content.
- Avatar: circular, accent-colored ring border denoting premium/tier status.

---

## 3. Information Architecture & Navigation

```
Bottom Tab Bar (persistent)
├── Home
│   ├── Featured carousel → Comic Detail
│   ├── Trending shelf → Comic Detail
│   └── Continue Reading shelf → Reader (resumes at last page)
├── Search
│   ├── Search bar (+ filter icon → advanced filter sheet)
│   ├── Genre quick-filter chips → filtered results / Category screen
│   ├── Popular Searches → search results
│   └── Recommended shelf → Comic Detail
├── Library
│   ├── Storage meter → Storage management screen
│   ├── Status filter tabs: All / Downloaded / Reading / Completed
│   ├── Active "continue" card → Reader
│   └── Grid → Comic Detail
└── Profile
    ├── Stats block (read-only)
    └── Reading Preferences (toggles) → Settings sub-screens where relevant

Non-tab screens (pushed):
- Comic Detail (from any cover tap) → Reader, Chapter List
- Reader (full-screen, chrome hidden by default)
- Categories (from Home "see all" or Search) → filtered results
- Chapter List (embedded in Comic Detail, or full screen if long)
```

### 3.1 Screen inventory & primary purpose

| Screen | Theme shown | Purpose |
|---|---|---|
| Home | Dark | Discovery landing page |
| Comic Detail | Dark | Series info + entry to reading/downloading |
| Library | Light | User's owned/in-progress/offline content |
| Search | Light | Query-driven and browse-driven discovery |
| Profile | Dark | Identity, stats, preferences |
| Categories | Dark | Genre-first browsing |
| *(New, required)* Reader | Theme-independent (always dark/black) | Actual page-by-page or scroll reading experience |
| *(New, required)* Downloads Manager | Theme-independent | Queue, progress, storage detail |
| *(New, required)* Import Local Files | Theme-independent | Bring-your-own .cbz/.cbr files (§6) |

---

## 4. PRD: Functional Requirements by Screen

### 4.1 Home
**Goal:** Get a returning user into a chapter within 2 taps.
- FR-1.1: Display a rotating **Featured Today** hero carousel (auto-advance every 5–7s, swipeable, dot indicator, tap → Comic Detail).
- FR-1.2: Featured item shows badge (e.g. "HOT RELEASE"), title, chapter count, genre tag(s), reader count.
- FR-1.3: **Trending Now** horizontal shelf — ranked by recent read velocity; shows cover, title, rating.
- FR-1.4: **Continue Reading** horizontal shelf — only titles with `progress > 0% and < 100%`, ordered by most-recently-read; tapping resumes Reader at exact saved page/panel.
- FR-1.5: Continue Reading cards show a progress indicator (bottom bar or ring) reflecting % of current chapter read.
- FR-1.6: Pull-to-refresh re-fetches featured/trending data.
- Edge case: empty Continue Reading shelf is hidden entirely (not shown empty).

### 4.2 Comic Detail
- FR-2.1: Header image (series art) with back button and bookmark/save-to-library toggle (persists filled/outline state).
- FR-2.2: Title, author/studio credit, aggregate rating + vote count, total views.
- FR-2.3: Genre/tag chip row (non-interactive display here, or tap → Category filter).
- FR-2.4: Synopsis text, truncated with "more" expansion if long.
- FR-2.5: Primary CTA **Read Now** → opens Reader at last-read chapter, or Chapter 1 if never opened.
- FR-2.6: Secondary CTA **All Chs** → triggers bulk-download flow for all chapters (with confirmation of size/storage impact).
- FR-2.7: Chapter list, recent-first by default (toggle to oldest-first optional), each row shows: chapter #, title, relative published date, per-row download control.
  - Download icon states: `not-downloaded` (cloud+arrow, tappable to queue), `in-progress` (circular progress ring), `downloaded` (solid check).
- FR-2.8: Tapping a chapter row (not the download icon) opens Reader at that chapter, regardless of download state (streams if not downloaded, given connectivity).

### 4.3 Library
- FR-3.1: Storage meter showing used/total offline storage in GB, updates live as downloads complete/are deleted.
- FR-3.2: Filter tabs: **All / Downloaded / Reading / Completed** — single-select, filters the grid below.
  - "Reading" = has progress but not complete. "Completed" = 100% of latest available chapter read. "Downloaded" = has ≥1 offline chapter regardless of read status.
- FR-3.3: Persistent "continue" card for the single most-recently-read in-progress title (title, chapter, % complete, pause/resume control).
- FR-3.4: Grid of library items: cover, title, rating, current downloaded/available chapter badge.
- FR-3.5: Long-press or swipe on a grid item → contextual actions (Remove download, Remove from library, Mark as completed).
- FR-3.6: Low-storage state: if free space < e.g. 500MB, surface a non-blocking banner suggesting cleanup.

### 4.4 Search
- FR-4.1: Search bar with live-as-you-type suggestions (debounced ~250ms) and a filter/sort icon opening an advanced filter sheet (status, genre, rating, sort order).
- FR-4.2: Genre quick-filter chip row — single or multi-select (spec assumption: single-select, matches "Action" highlighted alone in mock) filters the Recommended shelf below in place, without leaving the screen.
- FR-4.3: **Popular Searches** — ranked list (top 3+, expandable), each row tap → executes that search. Trend arrow = rising in popularity; bracket icon = newly trending/new entry.
- FR-4.4: **Recommended For You** shelf — personalized, driven by reading history + selected genre filter.
- FR-4.5: Empty/no-results state: show "no matches" message + suggest adjusting filters, never a blank screen.

### 4.5 Profile
- FR-5.1: Avatar, username, membership status line ("Premium Member · Since 2022"), tier badge.
- FR-5.2: Stats block: Comics Read (count), Reading Time (hours), Day Streak (consecutive days with ≥1 chapter read). All read-only, server-synced.
- FR-5.3: **Reading Preferences** toggle list:
  - Dark Theme — global app theme switch, instantly re-themes all screens.
  - Download on Wi-Fi only — gates the download queue (§6) from running on cellular.
  - Clear App Cache — shows current cache size (e.g. "2.4 GB"), tap → confirmation modal → clears non-essential cached images/thumbnails (NOT user-downloaded chapters).
  - New Chapter Alerts — push notification opt-in/out for followed series.
- FR-5.4: Streak logic must handle timezone consistently and grant grace (e.g., streak breaks only after a full missed calendar day in user's local timezone).

### 4.6 Categories
- FR-6.1: Grid of genre tiles (2-column), each with background art, name, and title count.
- FR-6.2: Tap tile → filtered browse view (reuses Search results layout) scoped to that genre.
- FR-6.3: **Hot Search Tags** — trope/keyword chips (#isekai, #regression, etc.) driven by a trending-tags service; tap → search results for that tag.

### 4.7 New required screens (not in mocks but necessary for a complete product)

**Reader (critical path, must design)**
- FR-7.1: Two reading modes: **vertical scroll** (webtoon-style, continuous) and **paginated** (page-by-page, swipe, for standard manga/comic layouts). Auto-detect based on source image aspect ratios if possible; otherwise user-toggleable.
- FR-7.2: Tap center = toggle chrome (top bar with title/chapter selector, bottom bar with page slider); tap edges (paginated mode) = prev/next page.
- FR-7.3: Progress auto-saves on every page/scroll-position change (debounced), synced to server when online, cached locally when offline.
- FR-7.4: Pinch-to-zoom on page image.
- FR-7.5: Chapter-end screen: rating prompt, "Next Chapter" CTA, related recommendations.
- FR-7.6: Brightness overlay control independent of system brightness (common in reader apps).

**Downloads Manager**
- FR-8.1: Queue view of in-progress/queued/failed downloads with per-item progress, pause/resume/cancel.
- FR-8.2: Retry-on-failure with backoff; explicit error surfaced for out-of-storage or network-lost cases.

**Import Local Files** — see §6 for full spec.

---

## 5. Recommended Technical Architecture

### 5.1 Stack recommendation
- **Cross-platform:** React Native (Expo bare workflow, for native module access) *or* Flutter. Both have mature libraries for zip/archive handling and file-system access needed for §6.
- **State/data:** A local-first architecture — SQLite (via `expo-sqlite`/`sqflite` or WatermelonDB/Drift) as the source of truth for library, progress, and download metadata, synced opportunistically to a backend (REST/GraphQL) for catalog data, recommendations, and cross-device sync.
- **Image loading/caching:** `react-native-fast-image` / Flutter `cached_network_image`, with a dedicated on-disk cache directory separate from the "Downloads" directory (cache is clearable via FR-5.3; downloads are not).
- **Background downloads:** Native background task APIs (`expo-task-manager` / `WorkManager` on Android, `URLSession` background config on iOS) so chapter downloads survive app backgrounding.

### 5.2 Data model (minimum viable schema)

```
Series
  id, title, author, studio, synopsis, coverUrl, bannerUrl,
  genres[], tags[], ratingAvg, ratingCount, viewCount, status(ongoing/completed)

Chapter
  id, seriesId, number, title, publishedAt, pageCount, sourceUrls[]

LibraryEntry (local, per-user)
  seriesId, addedAt, status(reading/completed/plan-to-read), lastReadChapterId,
  lastReadPage, isBookmarked

DownloadedChapter (local)
  chapterId, seriesId, localFilePath, format(images/cbz/pdf/imported),
  downloadedAt, sizeBytes, pageManifest[]  -- ordered local page paths

ReadingProgress (local + synced)
  userId, chapterId, currentPage, totalPages, updatedAt, percentComplete

UserProfile
  id, username, avatarUrl, tier, memberSince, statsCache{comicsRead, readingTimeMin, streakDays}

ImportedComic (local — for §6 file-system imports)
  id, sourceFilePath, format(cbz/cbr/cb7/pdf/folder), title(parsed or user-set),
  coverThumbPath, pageManifest[], importedAt, linkedSeriesId(nullable — if matched to catalog)
```

### 5.3 Sync strategy
- Reading progress and library status: **write-local-first**, sync to backend on a debounce (~3s idle) or on app background, with last-write-wins + timestamp conflict resolution.
- Catalog data (Series/Chapter): server is source of truth, cached locally with TTL (e.g., 1 hour for trending/featured, 24h for static series metadata).
- Downloads never require network once fetched — must be fully functional offline, including opening previously downloaded/imported comics, updating local progress, and viewing Library.

---

## 6. File-System Import & Local Comic Reading (Detailed Implementation Guide)

This is a **first-class feature**, not an edge case: users must be able to open comic archive files that already exist on their device (transferred via cable, cloud drive, downloaded from a browser, AirDrop, etc.) — not only chapters downloaded through Komik's own catalog.

### 6.1 Supported formats

| Format | Extension | Structure | Priority |
|---|---|---|---|
| Comic Book Zip | `.cbz` | ZIP archive of sequentially-named images | **P0 — must support** |
| Comic Book RAR | `.cbr` | RAR archive of images | **P0** |
| Comic Book 7-Zip | `.cb7` | 7z archive of images | P1 |
| Comic Book Tar | `.cbt` | TAR archive of images | P2 |
| Plain PDF (comic-formatted) | `.pdf` | Page-per-image PDF | **P0** |
| Loose image folder | (folder of `.jpg/.png/.webp`) | Directory, no archive | P1 |
| ComicRack metadata sidecar | `ComicInfo.xml` | Embedded inside CBZ/CBR root | P0 (parse if present) |

Rationale for P0 set: CBZ and PDF cover the overwhelming majority of scanlation/scan distribution in the wild; CBR is extremely common for older/scene-released content, so RAR decoding (proprietary, licensing-sensitive) is required despite added complexity.

### 6.2 Import entry points
1. **System share sheet** — register the app as a handler for `.cbz`, `.cbr`, `.cb7`, `.pdf` via `UTTypeIdentifier`/intent filters, so "Open With → Komik" works from Files app / Android file managers / email attachments.
2. **In-app "Import" action** in the Library screen — opens the native document picker (`expo-document-picker` / `file_picker`), scoped to the extensions above; supports multi-select.
3. **Watched folder (optional, power-user)** — user designates a folder (e.g., `Downloads/Komik`); app scans it on launch/foreground for new archive files and offers a batch-import prompt.

### 6.3 Import pipeline (step-by-step)

```
1. Receive file URI (from picker, share sheet, or folder scan)
2. Copy (not move) into app-managed sandbox storage:
     /AppData/Imports/{uuid}/original.{ext}
   → Never rely on the original external URI persisting (removable/cloud
     storage permissions can be revoked between launches; iOS security-
     scoped bookmarks must be used if you DO reference external URIs directly).
3. Detect format by extension + magic-byte sniffing (don't trust extension alone):
     - ZIP magic bytes (PK\x03\x04) → treat as CBZ
     - RAR magic bytes (Rar!\x1A\x07) → treat as CBR
     - 7z magic bytes → CB7
     - PDF magic bytes (%PDF) → PDF path
4. Extract page manifest WITHOUT fully unzipping to disk when avoidable:
     - CBZ: stream entries via a zip-reader library, list filenames,
       natural-sort them (see 6.4), extract to a local page cache directory
       lazily (extract-on-demand per page, or extract-all if file < e.g. 60MB).
     - CBR: same via a RAR-reading library (see 6.5 on licensing).
     - PDF: use a PDF rendering library to rasterize each page to an image
       at read time (don't pre-rasterize the whole document eagerly).
5. Look for ComicInfo.xml (or .json variants) in the archive root; parse
   Title, Series, Number, Writer, Genre if present to pre-fill metadata.
6. Generate a cover thumbnail from page 1 (or the ComicInfo-declared cover),
   downscaled and cached.
7. Attempt fuzzy-match against the Komik catalog by parsed title/series
   (optional nicety): if matched, offer to "link" this import to the
   existing Series record so it appears merged with catalog metadata and
   sits alongside catalog progress tracking; if unmatched, create it as a
   standalone ImportedComic entry.
8. Insert row into ImportedComic table; refresh Library UI.
9. Handle failure states explicitly: corrupt archive, password-protected
   archive (CBR/ZIP can be password protected — detect and prompt for
   password rather than silently failing), unsupported format, empty
   archive (0 images found).
```

### 6.4 Page ordering rules
Filenames inside archives are inconsistent (`001.jpg`, `page1.png`, `IMG_0001.webp`, mixed casing). Implement **natural sort** (numeric-aware string comparison, not pure lexicographic) so `page2.jpg` sorts before `page10.jpg`. Fall back to embedded PDF page order, or ComicInfo.xml page-list order, when present — that takes precedence over filename sort.

### 6.5 Library recommendations & licensing notes
- **CBZ/ZIP:** MIT/BSD-licensed zip libraries are widely available on both RN and Flutter (`react-native-zip-archive`, Dart `archive` package) — no licensing concerns.
- **CBR/RAR:** RAR decompression is patent/licensing-encumbered for the *writer*, but read-only unrar implementations (e.g., `unrar`-based read-only bindings, or the free "unrar" community source under its own restricted-but-freely-redistributable license) are commonly used read-only in comic reader apps. Vet the specific library's license before shipping; note this explicitly as an engineering task, not an assumption to skip.
- **PDF:** Use platform-native PDF rendering where possible (`PDFKit` on iOS, `PdfRenderer` on Android, or a cross-platform wrapper) rather than a heavy pure-JS renderer, for performance on large scanned PDFs.
- **7z/CBT:** Lower priority; pure-JS/Dart 7z and tar readers exist but are less battle-tested — gate behind P1/P2.

### 6.6 Reader integration
- `ImportedComic` and `DownloadedChapter` must both resolve to the **same internal `PageSource` interface** consumed by the Reader (§4.7), so the reader UI doesn't need to know whether pages came from Komik's catalog download or a user-imported file:
  ```
  interface PageSource {
    pageCount: number
    getPageUri(index: number): Promise<string>   // local file:// URI, resolved
                                                    // lazily (extract-on-demand
                                                    // for archives, rasterize-
                                                    // on-demand for PDF)
    getThumbnailUri(index: number): Promise<string>
  }
  ```
- Reading progress for imported files is tracked the same as catalog chapters (`ReadingProgress`, keyed by `ImportedComic.id` instead of `chapterId`), preserving streaks/stats parity so imported reading counts toward the Profile stats (FR-5.2) — a deliberate product decision to confirm with stakeholders, since it affects "Comics Read" integrity if desired to be catalog-only.

### 6.7 Performance & memory constraints
- Never load an entire archive's images into memory at once. Extract-on-demand with a small look-ahead cache (current page ± 2).
- Downscale extracted pages to a max dimension (e.g., 2048px longest edge) for display; keep original bytes on disk only, not decoded bitmaps, in the cache.
- Evict decoded-bitmap memory cache aggressively on `onPause`/background.
- For very large CBZ/PDF files (500MB+ scan-quality archives), show extraction/parsing progress on first open rather than a blocking spinner.

### 6.8 Storage accounting
Imported files must be counted in the Library's storage meter (FR-3.1) alongside catalog downloads, since they occupy the same device storage — do not display two separate, confusing storage totals.

### 6.9 Error/edge-case matrix

| Scenario | Required behavior |
|---|---|
| Corrupt/truncated archive | Reject import, show specific error ("This file appears damaged"), do not create a broken Library entry. |
| Password-protected archive | Prompt for password; store nothing if user cancels. |
| Archive with 0 valid images | Reject with "No readable pages found in this file." |
| Duplicate import (same file re-imported) | Detect via content hash; prompt "Already in your library" instead of creating a duplicate entry. |
| Extremely large file (>2GB) | Warn before import; ensure streaming extraction avoids OOM. |
| External storage permission revoked mid-session (Android scoped storage / iOS) | Fail gracefully on next access with a clear "file no longer accessible, re-import?" prompt rather than a crash. |

---

## 7. Notifications, Permissions & Platform Requirements

- **File type association:** Register CBZ/CBR/CB7/PDF/CBT in `Info.plist` (`UTExportedTypeDeclarations`) and Android manifest `intent-filter` (`android.intent.action.VIEW`, matching MIME types/extensions).
- **Storage permission:** Android scoped storage (`READ_MEDIA_*` / SAF document tree) for folder-watch feature; iOS security-scoped bookmarks for any externally-referenced (not copied) file.
- **Push notifications:** Required for FR-5.3 "New Chapter Alerts" — standard APNs/FCM registration flow, with a per-series follow/subscribe model (not just a single global toggle) if catalog scale warrants it — flag as a scope decision.
- **Background execution:** Required for Downloads Manager (§4.7) to continue chapter downloads when app is backgrounded.

---

## 8. Open Questions / Assumptions to Confirm With Stakeholders

1. Genre filter chips on Search (§4.4): single-select vs. multi-select — mock only shows one active state.
2. Do imported local files (§6.6) count toward "Comics Read" / streak stats, or are stats catalog-only?
3. Is there a backend catalog at all for v1, or is this fully local-file-first with catalog browsing as a later phase?
4. Membership tiers (Gold Tier badge) — what gates Premium vs Free (ad-free, download limits, offline caps)?
5. CBR licensing: confirm legal sign-off on chosen unrar library before shipping to app stores.

---

## 9. Recommended Stack Decision: React Native

**Decision: build on React Native (bare/dev-client workflow, not Expo managed).** Rationale and tradeoffs below, followed by a concrete starter library map for every native-dependent piece of this spec.

### 9.1 Why React Native over native (iOS/Android) or Flutter

- **Feature mix favors shared code.** The majority of this app — feeds, grids, search, profile, theming, settings — is standard CRUD/UI work with no need for platform-specific rendering. Writing it once in RN instead of twice (Swift + Kotlin) is a large velocity win for a small team.
- **The hard parts already have RN solutions.** CBZ/ZIP extraction, PDF rendering, background downloads, and file-type association (the riskiest items in §6) all have maintained RN libraries or thin native-module wrappers — this isn't unproven ground.
- **Faster UI iteration.** Given how visual/UX-heavy this spec is (theme system, card components, reader chrome), RN's JS-level hot reload beats native's build/deploy loop for the volume of screens involved.
- **Vs. Flutter specifically:** ranked lower here because the CBZ/CBR/PDF comic-reader library ecosystem and prior art is noticeably thinner in Dart than in JS/RN — more would need to be built from scratch.
- **When native would still win:** if best-in-class reader performance (zoom/pan on huge scan-quality images) is the single biggest differentiator and the team is willing to hand-tune Core Animation/Android rendering, or if separate iOS/Android teams already exist and platform-specific polish outweighs shared velocity.

**Bare/dev-client, not Expo managed:** needed because several §6 requirements (custom native modules for RAR, background download tasks, file-type association) require native module access that Expo's managed workflow restricts or complicates.

### 9.2 Starter library map

| Need (spec ref) | Library | Notes |
|---|---|---|
| Navigation/tab bar (§3) | `@react-navigation/native` + `@react-navigation/bottom-tabs` | Standard choice; supports the 4-tab + pushed-screen IA in §3. |
| State/local DB (§5.2) | `expo-sqlite` (works in bare workflow) or WatermelonDB | WatermelonDB adds reactive sync-friendly models if backend sync (§5.3) grows complex; plain SQLite is fine for v1. |
| Image loading/caching (§5.1) | `react-native-fast-image` | Separate disk cache from Downloads directory, per §5.1 note. |
| CBZ/ZIP extraction (§6.3, §6.5) | `react-native-zip-archive` | MIT-licensed, no licensing concerns; supports streaming entry listing needed for extract-on-demand (§6.7). |
| CBR/RAR extraction (§6.5) | `react-native-unrar` (or a maintained fork) — **license review required before shipping** | Confirm redistribution terms for the underlying unrar source; flagged as an open item in §8. |
| PDF rendering (§6.3, §6.5) | `react-native-pdf` (wraps native `PDFKit`/`PdfRenderer`) | Prefer this over pure-JS PDF.js port for performance on large scanned PDFs, per §6.5. |
| Document/file picker (§6.2) | `react-native-document-picker` (or `expo-document-picker` in dev-client) | Multi-select, scoped to `.cbz/.cbr/.cb7/.pdf`. |
| File-type association / "Open With" (§6.2, §7) | Native config: `Info.plist` `UTExportedTypeDeclarations` (iOS) + `AndroidManifest.xml` `intent-filter` (Android) | Not a JS library — requires native project file edits regardless of RN vs. native app. |
| Background downloads (§4.7 Downloads Manager, §7) | `react-native-background-fetch` + `react-native-background-downloader` | Wraps `URLSession` background config (iOS) and `WorkManager` (Android); expect occasional native-layer debugging. |
| File-system access / sandbox copy (§6.3 step 2) | `react-native-fs` or `react-native-blob-util` | Used for copying picked/shared files into app-managed storage. |
| Push notifications (§5.3, §7) | `react-native-firebase` (Cloud Messaging) or `expo-notifications` (dev-client compatible) | Backs "New Chapter Alerts" toggle. |
| Zoom/pan reader gestures (§4.7 FR-7.4) | `react-native-gesture-handler` + `react-native-reanimated` | De facto standard for smooth pinch-to-zoom; also used for reader chrome show/hide transitions. |
| Natural sort (§6.4) | `natsort` (small JS utility) | No native dependency needed for filename ordering logic. |

### 9.3 Native-module exceptions to plan for

Even with RN as the primary framework, budget engineering time for these areas where native-layer work is the exception rather than the default:
- CBR/RAR decoding — native binding review and licensing sign-off (§6.5, §8).
- Background download task reliability across app kill/relaunch on both platforms.
- File-type association manifest/plist configuration (one-time native project setup, not ongoing).
- Reader memory/performance tuning if large scan-quality images cause jank on lower-end Android devices — may require a custom native image-decoding module if the JS-level libraries above prove insufficient.

---

## 10. Build Priority (suggested phasing for the agent)

**Phase 1 — Core reading loop:** Reader (paginated + scroll), Comic Detail, Home shelf, local SQLite data layer, theme system.
**Phase 2 — Library & downloads:** Library screen, Downloads Manager, catalog chapter download pipeline.
**Phase 3 — Local file import:** CBZ/PDF import (P0), reader integration via shared `PageSource` interface, storage accounting.
**Phase 4 — Discovery & social layer:** Search, Categories, recommendations, Profile stats/streaks, notifications.
**Phase 5 — Hardening:** CBR support, watched-folder import, password-protected archives, large-file performance tuning.
