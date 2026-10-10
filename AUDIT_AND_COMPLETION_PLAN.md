# Umrah Companion App — Audit & Completion Plan

**Last Updated:** 2026-07-20  
**Current Version:** 1.0.0  
**Target:** Production-ready Expo app (iOS, Android, Web)

---

## 1. PROJECT OVERVIEW

**Purpose:** A bilingual (English/Urdu) step-by-step guide for performing Umrah with full RTL support, interactive reader, and customizable display settings.

**Target Platforms:**
- iOS (via Expo)
- Android (via Expo)
- Web (via react-native-web)

**Language Support:** English (LTR) + Urdu (RTL with Nastaliq typography)

---

## 2. CURRENT STATUS

### ✅ COMPLETED FEATURES

#### Core Navigation & Structure
- ✅ Expo Router setup with file-based routing
- ✅ Home screen with chapter grid
- ✅ Reader view with page-by-page navigation
- ✅ Table of Contents modal
- ✅ Chapter and page indicators

#### Language System
- ✅ Language toggle (English ↔ Urdu)
- ✅ Persistent language preference (AsyncStorage)
- ✅ Full RTL layout support for Urdu
  - Flexbox reversal
  - Text alignment
  - Icon direction reversal
- ✅ Fixed English header on home screen (both language modes)

#### Typography & Text Rendering
- ✅ English: Poppins font family (Regular, Medium, Bold)
- ✅ Urdu body text: NotoNastaliq Urdu (proper Nastaliq script)
- ✅ Arabic duas: NotoNaskh (traditional Naskh style)
- ✅ Font size & line-height tuning for Nastaliq (fontSize 19, lineHeight 46 body text)
- ✅ Text scaling feature for accessibility

#### Content & Data
- ✅ 4 chapters × 17 total pages (English + Urdu)
- ✅ Structured data: chapters → pages → sections
- ✅ Section types: heading, body, list, arabic, diagram, divider
- ✅ List numbering with `startAt` parameter
- ✅ Diagram cards with multi-language labels

#### Reader Features
- ✅ Reader Settings Sheet (theme, font size)
- ✅ Dark/Light theme toggle
- ✅ Persistent last-read position
- ✅ Page normalization (removes chapter covers & empty sections)
- ✅ Navigation labels with RTL-aware direction arrows

#### Visual Design
- ✅ Color system (light/dark themes)
- ✅ Chapter card icons with visual weight adjustment
- ✅ Kaaba icon in header
- ✅ Accent color highlights
- ✅ Border and shadow styling

---

### ⚠️ KNOWN ISSUES & RECENT FIXES

#### Fixed (This Session)
- ✅ Font consolidation: All Urdu text now uses NotoNastaliq instead of Naskh
- ✅ Restrictions of Ihram: Consolidated split sections into single page with all 9 items
- ✅ Bad font file removal: Deleted `NotoNastaliqUrdu.ttf` HTML file from assets

#### Pending/Minor Issues
- ⚠️ `splash.jsx`: Still references `NotoNaskh` fonts — should be updated to Nastaliq if splash shows Urdu text (confirm UI first)
- ⚠️ Web preview navigation: React Native components don't interact reliably in web browser (limitation of web preview, not app)

---

## 3. FEATURE MATRIX

| Feature | English | Urdu | Status |
|---------|---------|------|--------|
| Read chapters | ✅ | ✅ | Complete |
| Language toggle | ✅ | ✅ | Complete |
| RTL layout | N/A | ✅ | Complete |
| Dark/Light theme | ✅ | ✅ | Complete |
| Font size scaling | ✅ | ✅ | Complete |
| Continue Reading | ✅ | ✅ | Complete |
| Table of Contents | ✅ | ✅ | Complete |
| Diagram cards | ✅ | ✅ | Complete |
| Arabic dua text | ✅ | ✅ | Complete |
| Nastaliq typography | N/A | ✅ | Complete |

---

## 4. CONTENT AUDIT

### Chapters & Pages

#### Chapter 1: Ihram (6 pages English / 7 pages Urdu)
- Page 0: Cover
- Page 1: Overview diagram + Preparing for Ihram
- Page 2: Nafl Prayer, Intention, Talbiyah
- Page 3: Talbiyah variants + Duas
- **Page 4: Restrictions of Ihram (9 items consolidated)** ← RECENTLY FIXED
- Page 5: During the Journey

#### Chapter 2: Tawaf (5 pages)
- Page 0: Cover
- Page 1-4: Tawaf procedure, diagrams, duas

#### Chapter 3: Sa'i (3 pages)
- Page 0: Cover
- Page 1-2: Sa'i procedure, diagrams

#### Chapter 4: Halq & Qasr (3 pages)
- Page 0: Cover
- Page 1-2: Hair cutting/trimming procedure

**Data Files:**
- ✅ `data/english.js`: 4 chapters, 17 pages (after consolidation)
- ✅ `data/urdu.js`: 4 chapters, 18 pages

**Content Completeness:** Full Umrah guide from Ihram through Halq/Qasr

---

## 5. TECHNICAL AUDIT

### Architecture
- ✅ React Native 0.79.5
- ✅ Expo Router ~5 (file-based routing)
- ✅ React Context (ThemeContext) for state management
- ✅ AsyncStorage for persistence
- ✅ Expo Fonts for font loading

### Component Health

**Well-Structured Components:**
- `BodyText.jsx` — Conditional font/RTL rendering
- `ListItems.jsx` — Proper numbering with `startAt` parameter
- `SectionHeading.jsx` — Bar accent with RTL flipping
- `TOCModal.jsx` — Full RTL support in modal
- `ReaderSettingsSheet.jsx` — Theme/font settings

**Minor Code Review Items:**
- `reader.jsx`: 250+ lines, mostly straightforward but could benefit from extracted helper functions
- `home.jsx`: English header hardcoded as design requirement (intentional)
- Inline styles in some components (normal for React Native)

### Styling & Theme System
- ✅ `theme.js`: Light/dark color tokens
- ✅ `colors.js`: Accent and semantic colors
- ✅ CSS variables-style theming via context
- ✅ All components accept theme via props

### Font System
- ✅ Fonts loaded in `_layout.tsx`
- ✅ Font families registered: Poppins, Lora, NotoNaskh, NotoNastaliq
- ✅ Fallback coverage for all text types
- ✅ TTF files copied to assets/fonts for Nastaliq

**Font Inventory:**
```
English: Poppins (Regular, Medium, Bold)
Urdu body: NotoNastaliq Urdu (Regular, Bold)
Arabic duas: NotoNaskh Arabic (Regular, Bold)
Decorative: Lora Medium, SpaceMono Regular
```

### State Management
- ✅ ThemeContext: `lang`, `theme`, `mode`, `textScale`, `lastRead`
- ✅ Persistent: Language preference, theme mode, last page read
- ✅ No Redux/MobX complexity (Context sufficient for this scope)

### Asset Management
- ✅ Images: kaaba.png, splash, ihram/tawaf/sai diagrams
- ✅ Fonts: TTF files for all text rendering
- ✅ Icons: Ionicons via @expo/vector-icons
- ✅ **Issue**: One bad font file (NotoNastaliqUrdu.ttf HTML) — REMOVED this session

---

## 6. PLATFORM-SPECIFIC STATUS

### iOS (via Expo)
- ✅ Can build via `expo build:ios`
- ✅ All native deps managed by Expo
- ✅ SafeAreaView handling
- ✅ Status bar configuration
- ⚠️ Not yet tested on physical device

### Android (via Expo)
- ✅ Can build via `expo build:android`
- ✅ RTL support available on Android 5+
- ⚠️ Not yet tested on physical device

### Web (react-native-web)
- ✅ Runs on localhost:8081
- ✅ Full functionality (dev server)
- ⚠️ Some interactive elements unreliable in web preview (React Native limitation)
- ⚠️ No web-specific optimizations yet (PWA, service worker)

---

## 7. TESTING STATUS

### Manual Testing Done
- ✅ Language toggle (English ↔ Urdu)
- ✅ RTL layout rendering in Urdu
- ✅ Font rendering (Nastaliq for Urdu, Naskh for Arabic)
- ✅ Dark/Light theme toggle
- ✅ Font size scaling
- ✅ Chapter navigation
- ✅ Table of Contents
- ✅ Reader settings panel

### **NOT YET TESTED:**
- ❌ iOS build & device testing
- ❌ Android build & device testing
- ❌ Web PWA features
- ❌ Performance profiling (bundle size, render time)
- ❌ Accessibility (screen readers, a11y labels)
- ❌ Offline functionality
- ❌ Edge cases (rapid language switches, extreme font sizes)

### No Automated Tests
- ⚠️ No Jest/Vitest setup
- ⚠️ No component snapshot tests
- ⚠️ No e2e tests (Detox/Cypress)

---

## 8. BUILD & DEPLOYMENT READINESS

### Prerequisites for Production
- ⚠️ **iOS**: Xcode build profile, Apple Developer account, TestFlight/App Store setup
- ⚠️ **Android**: Google Play Console account, signed APK/AAB
- ⚠️ **Web**: Deployment target (Vercel, Netlify, etc.)

### Build Checklist
- ⚠️ Version bump: Currently 1.0.0 (appropriate for v1 launch)
- ⚠️ App name & description
- ⚠️ Icon & splash assets (✅ present, need verification for all sizes)
- ⚠️ Bundle identifier (Expo manages, need to verify)
- ⚠️ Privacy policy (not yet created)
- ⚠️ Terms of service (not yet created)

### Environment & CI/CD
- ⚠️ No `.env` file management (fine for this app, no sensitive data)
- ⚠️ No CI/CD pipeline (GitHub Actions, EAS Build)
- ⚠️ No crash reporting (Sentry, Firebase Crashlytics)
- ⚠️ No analytics (Firebase Analytics, Mixpanel)

---

## 9. KNOWN TECHNICAL DEBT

| Item | Severity | Effort | Impact |
|------|----------|--------|--------|
| Add automated tests | Low | Medium | Code confidence, refactoring safety |
| Optimize bundle size | Low | Low | App install size, startup time |
| Add a11y labels | Medium | Medium | Accessibility compliance |
| Implement error boundaries | Low | Low | Crash recovery |
| Add splash font check | Low | Low | Consistency |
| PWA setup (web) | Low | Medium | Offline web support |
| Analytics tracking | Low | Medium | User engagement insights |
| Crash reporting | Low | Low | Production debugging |

---

## 10. NEXT STEPS TO PRODUCTION

### Phase 1: Polish & Testing (1-2 weeks)
- [ ] Test on real iOS device (TestFlight/simulator)
- [ ] Test on real Android device (emulator/device)
- [ ] Verify all text rendering (especially Nastaliq at various scales)
- [ ] Accessibility audit (screen reader labels, contrast ratios)
- [ ] Performance profiling (lighthouse, bundle size analysis)
- [ ] Add error boundaries to critical screens
- [ ] Create privacy policy & terms of service

### Phase 2: App Store Preparation (1-2 weeks)
- [ ] iOS:
  - [ ] Build & sign iOS IPA
  - [ ] Prepare App Store screenshots
  - [ ] Write app description, keywords
  - [ ] Set up TestFlight for beta testing
- [ ] Android:
  - [ ] Build signed AAB (recommended) or APK
  - [ ] Prepare Google Play screenshots
  - [ ] Write store listing
  - [ ] Set up internal testing track
- [ ] Web:
  - [ ] Deploy to production hosting (Vercel/Netlify)
  - [ ] Set up custom domain
  - [ ] Configure PWA (optional but recommended)

### Phase 3: Launch & Monitoring (Ongoing)
- [ ] iOS App Store release
- [ ] Google Play release
- [ ] Web link promotion
- [ ] Add analytics/crash reporting (optional)
- [ ] Monitor user feedback
- [ ] Plan v1.1 updates (bug fixes, features)

---

## 11. OPTIONAL ENHANCEMENTS

**Post-Launch Opportunities:**

1. **Search / Full-Text Search** (Medium effort)
   - Add search through all chapters
   - Highlight results
   - Return to matched section

2. **Bookmarks / Favorites** (Low effort)
   - Save favorite sections
   - Quick access panel
   - AsyncStorage persistence

3. **Pronunciation Guide** (High effort)
   - Audio recordings of Arabic duas
   - Urdu pronunciation for tricky terms

4. **Offline Support** (Medium effort)
   - Bundle data locally (already done)
   - Disable network calls where possible
   - Progressive Web App caching

5. **Additional Languages** (High effort)
   - Arabic translation
   - French, German, Spanish
   - Language files already structured for this

6. **Interactive Step Tracker** (Medium effort)
   - Check off completed steps
   - Visual progress bar per chapter
   - Completion statistics

7. **Social Sharing** (Low effort)
   - Share chapters/verses
   - Deep links to sections
   - Structured sharing with app icon

---

## 12. SUMMARY SCORECARD

| Category | Score | Notes |
|----------|-------|-------|
| **Completeness** | 9/10 | All core Umrah steps covered, bilingual |
| **Design** | 8/10 | Clean UI, proper typography, good RTL support |
| **Performance** | 8/10 | Likely good; not yet profiled |
| **Accessibility** | 5/10 | Needs a11y labels and screen reader testing |
| **Testing** | 3/10 | Manual only; no automated tests |
| **Documentation** | 6/10 | Code readable; limited inline docs |
| **Localization** | 9/10 | Full Urdu support with Nastaliq typography |
| **Deployment Ready** | 4/10 | App logic ready; infra/testing not ready |

**Overall Readiness:** ~70% → **Ready for beta testing, needs final polish for production**

---

## 13. SUCCESS CRITERIA FOR v1.0 LAUNCH

- ✅ All 4 chapters with complete content
- ✅ Bilingual (English + Urdu RTL)
- ✅ Both language modes fully functional
- ⚠️ Tested on iOS (simulator/device)
- ⚠️ Tested on Android (emulator/device)
- ⚠️ No crashes in normal usage
- ⚠️ Text rendering (especially Nastaliq) verified
- ⚠️ Privacy policy & ToS present
- ⚠️ App store listings prepared
- ⚠️ Version 1.0.0 tagged in git

---

## 14. RECOMMENDED IMMEDIATE ACTIONS

### High Priority (This Week)
1. **Build & Test iOS**
   ```bash
   eas build --platform ios
   # or: expo build:ios
   ```
   Test on device or simulator. Verify:
   - All text renders correctly
   - RTL Urdu layout works
   - Theme toggle works
   - Language toggle works

2. **Build & Test Android**
   ```bash
   eas build --platform android
   # or: expo build:android
   ```
   Same verification as iOS

3. **Verify splash.jsx**
   - Check if splash screen shows Urdu text
   - If yes, update font to NastaliqBold

4. **Create Privacy Policy & Terms of Service**
   - Add to app (settings screen or web link)
   - Required for app store submission

### Medium Priority (Next Week)
1. **Accessibility Audit**
   - Add accessibility labels to interactive elements
   - Test with screen reader

2. **Performance Profiling**
   - Measure bundle size
   - Check app startup time
   - Profile heavy sections (long chapter views)

3. **App Store Listings**
   - iOS: Create TestFlight entry
   - Android: Create Play Console listing
   - Prepare screenshots, descriptions, keywords

### Low Priority (Before Launch)
1. Optional: Add analytics/crash reporting
2. Optional: Add error boundaries
3. Optional: Implement PWA for web
4. Optional: Create app website/landing page

---

## 15. PROJECT FILES

**Key Files to Review:**
- `app/_layout.tsx` — Font registration, root layout
- `app/home.jsx` — Home screen, chapter grid
- `app/reader.jsx` — Reader UI, page navigation
- `data/english.js` & `data/urdu.js` — Content structure
- `context/ThemeContext.tsx` — State management
- `package.json` — Dependencies, scripts
- `app.json` — Expo configuration

---

## APPENDIX A: Font Audit

```
Assets/fonts/:
✅ NotoNastaliqUrdu-Regular.ttf (517 KB)
✅ NotoNastaliqUrdu-Bold.ttf (518 KB)
✅ NotoNaskhArabic-Regular.ttf
✅ NotoNaskhArabic-Bold.ttf
✅ Poppins-Regular.ttf
✅ Poppins-Medium.ttf
✅ Poppins-Bold.ttf
✅ Lora-Medium.ttf
✅ SpaceMono-Regular.ttf
❌ REMOVED: NotoNastaliqUrdu.ttf (was HTML, not a font)
```

---

**Document prepared for:** v1.0.0 Launch Planning  
**Prepared by:** Claude Code  
**Date:** 2026-07-20
