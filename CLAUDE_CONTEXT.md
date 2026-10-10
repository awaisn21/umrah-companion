# Claude Context File - Umrah Companion Project

**Save this file and share with Claude when asking for help in future sessions.**

---

## PROJECT OVERVIEW

**Project Name:** Umrah Companion  
**Type:** React Native + Expo App  
**Languages:** English (LTR) + Urdu (RTL with Nastaliq typography)  
**Platforms:** iOS 13+, Android 5+, Web  
**Location:** `/Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo`  
**Status:** ~70% complete, code ready for launch  
**Current Phase:** Terminal-based launch workflow (building & submitting to app stores)

---

## CURRENT STATE

### What's Done ✅
- 4 complete chapters: Ihram, Tawaf, Sa'i, Halq/Qasr
- Full bilingual content (English + Urdu)
- Complete RTL layout support for Urdu
- Nastaliq typography (proper Urdu script, not Naskh)
- Dark/Light theme toggle
- Font size scaling
- Persistent state (last read page)
- Reader settings (theme, font size)
- Navigation (TOC modal, page navigation)
- All components styled and working
- All fonts installed and registered
- Code audit passed (linting, security)

### What's Not Done ❌
- ⚠️ Content not yet finalized (text will be updated later)
- Not yet built for iOS
- Not yet built for Android
- Not submitted to app stores
- No legal documents yet (Privacy Policy, Terms)
- No screenshots created
- Not tested on real devices

### What's In Progress 🔄
- Following terminal-based launch workflow
- Preparing for EAS build & app store submission

---

## TECH STACK

```
Frontend:
├─ React Native 0.79.5
├─ Expo Router ~5 (file-based routing)
├─ React 19
├─ Expo 53
└─ Typescript ~5.8

Fonts:
├─ Poppins (English body text)
├─ Lora (Decorative)
├─ NotoNastaliq Urdu (Urdu body text - Nastaliq script)
└─ NotoNaskh Arabic (Arabic duas - Naskh script)

State Management:
├─ React Context (ThemeContext)
├─ AsyncStorage (persistence)
└─ Expo Router params

Build:
├─ EAS (Expo Application Services)
├─ Expo CLI
└─ Supports iOS + Android + Web
```

---

## PROJECT STRUCTURE

```
UmrahCompanionExpo/
├── app/                          # Screens & layouts
│   ├── _layout.tsx              # Root layout, font registration
│   ├── home.jsx                 # Home screen with chapters
│   ├── reader.jsx               # Main reader view
│   └── splash.jsx               # Splash screen
│
├── components/                   # Reusable components
│   ├── BodyText.jsx             # Paragraph text (Urdu/English)
│   ├── SectionHeading.jsx       # Section title with accent bar
│   ├── ListItems.jsx            # Numbered lists with RTL support
│   ├── ArabicText.jsx           # Arabic dua text (Naskh font)
│   ├── ArabicTranslation.jsx    # Urdu translation of Arabic
│   ├── ChapterHeading.jsx       # Chapter cover heading
│   ├── DiagramCard.jsx          # Diagram cards with labels
│   ├── TOCModal.jsx             # Table of contents modal
│   ├── ReaderSettingsSheet.jsx  # Theme & font size settings
│   └── [others]                 # UI components
│
├── data/                         # Content data
│   ├── english.js               # English content structure
│   ├── urdu.js                  # Urdu content structure
│   └── format: chapters → pages → sections
│
├── context/
│   └── ThemeContext.tsx         # Global state (lang, theme, etc)
│
├── assets/
│   ├── fonts/                   # TTF font files
│   │   ├── NotoNastaliqUrdu-*.ttf
│   │   ├── NotoNaskhArabic-*.ttf
│   │   ├── Poppins-*.ttf
│   │   └── [others]
│   └── images/                  # PNG images
│       ├── kaaba.png
│       ├── splash_bg.png
│       ├── ihram.png, tawaf.png, etc
│
├── constants/
│   ├── colors.js               # Color tokens (light/dark themes)
│   └── theme.js                # Theme definitions
│
├── DOCUMENTATION FILES:
│   ├── START_HERE.md           # 👈 Begin here (overview)
│   ├── TERMINAL_WORKFLOW.md    # Detailed explanations
│   ├── COMMAND_REFERENCE.md    # Copy-paste commands
│   ├── CONTENT_STATUS.md       # Content finalization notes
│   └── CLAUDE_CONTEXT.md       # This file
│
└── Config:
    ├── app.json               # Expo config
    ├── eas.json              # EAS build config
    ├── package.json          # Dependencies
    └── tsconfig.json         # TypeScript config
```

---

## KEY DECISIONS & CONSTRAINTS

### Typography
- **Urdu:** NotoNastaliq (Nastaliq script) - matches reference PDF
- **Arabic:** NotoNaskh (Naskh script) - traditional Arabic style
- **English:** Poppins - clean, modern
- **Why:** Nastaliq is proper Urdu script; Naskh is proper Arabic script

### RTL Implementation
- `flexDirection: 'row-reverse'` for containers
- `textAlign: 'right'` for text
- `writingDirection: 'rtl'` for text input
- Icon reversals for nav arrows
- Progress bar reversal in RTL
- All hardcoded in components (no CSS-in-JS variables)

### Content Structure
- Chapters → Pages → Sections (hierarchical)
- Section types: heading, body, list, arabic, diagram, divider
- List items support `startAt` parameter for continuous numbering
- Pages normalized: removes chapter covers & empty sections

### State Management
- React Context for theme, language, font scale
- AsyncStorage for persistence (language, last page read, theme)
- No Redux (overkill for this app)

---

## COMMON TASKS & COMMANDS

### Development

```bash
# Install & start dev server
npm install
npm start                    # Start Expo dev server

# Launch on devices
npm run ios                  # iOS Simulator
npm run android             # Android Emulator
npm run web                 # Web browser

# Code quality
npm run lint               # ESLint check
npm audit                  # Security audit
```

### Building & Submission

```bash
# Authenticate
expo login
eas init

# Build for app stores
eas build --platform ios    # iOS production build
eas build --platform android # Android production build

# Check build status
eas build:view

# Submit to stores (see COMMAND_REFERENCE.md for details)
# iOS: Upload IPA to App Store Connect
# Android: Upload AAB to Google Play Console
```

### Content Updates

```bash
# Edit content
vim data/english.js
vim data/urdu.js

# Verify syntax
node -e "require('./data/english.js'); console.log('OK')"
node -e "require('./data/urdu.js'); console.log('OK')"

# Test changes
npm run ios  # Restart dev server to see updates
```

---

## KNOWN ISSUES & NOTES

### Fixed (This Session)
- ✅ Font switched from Naskh to Nastaliq for proper Urdu typography
- ✅ Restrictions of Ihram consolidated from 2 pages to 1 (no duplicate headings)
- ✅ Progress bar fixed to move RTL in Urdu mode

### Pending
- ⚠️ Content not finalized — text will be updated before launch
- ⚠️ splash.jsx still references NotoNaskh (should verify if splash shows Urdu)
- ⚠️ No automated tests (manual testing only for v1.0)

### Design Decisions
- English header section on home screen stays English in both language modes (requirement)
- Navigation labels stay English but mirror direction in RTL ("← Previous" becomes "Previous →")
- All user preferences stored locally (no cloud sync needed)
- App is offline-first (all content bundled)

---

## LAUNCH CHECKLIST (Terminal-Based)

### Phase 1: Setup (Day 1-2)
- [ ] Verify prerequisites (Node, Expo, Git, Xcode, Java)
- [ ] Install npm packages
- [ ] Run code audit (lint, security)
- [ ] Create legal docs (Privacy, Terms)
- [ ] Initialize EAS

### Phase 2: Build (Day 3)
- [ ] Build iOS (automated ~15 min)
- [ ] Build Android (automated ~20 min)
- [ ] Download IPA & AAB files

### Phase 3: Submit (Day 4-7)
- [ ] Create App Store Connect & Play Console accounts
- [ ] Upload builds to both stores
- [ ] Fill app store details
- [ ] Submit for review
- [ ] Monitor approval status
- [ ] Release when approved ✓

---

## HOW TO USE THIS CONTEXT FILE

### In Future Conversations with Claude

**Option 1: Paste this file directly**
```
You: [Paste this file]
You: I need to [task]. Here's my project context above.
Claude: [Responds with project-specific help]
```

**Option 2: Reference specific sections**
```
You: Based on TECH_STACK section, how should I...
Claude: [Tailored answer using context]
```

**Option 3: Share for collaboration**
```
You: Can you review this change? [See PROJECT_STRUCTURE]
Claude: [Reviews with understanding of project layout]
```

---

## IMPORTANT NOTES FOR FUTURE SESSIONS

1. **Content is NOT finalized** — See CONTENT_STATUS.md before launch
2. **All guides are terminal-based** — No desktop UI (follow COMMAND_REFERENCE.md)
3. **Typography is critical** — Keep Nastaliq for Urdu, Naskh for Arabic
4. **RTL is throughout the app** — Test both language modes
5. **App is offline-first** — All content bundled, no external APIs
6. **EAS is used for builds** — Expo's cloud build service (faster than local)

---

## WHERE TO START (Next Session)

1. Read: START_HERE.md
2. Read: TERMINAL_WORKFLOW.md (understanding)
3. Copy commands from: COMMAND_REFERENCE.md (execution)
4. Update content: See CONTENT_STATUS.md (before launch)
5. Run: `bash start_terminal.sh` (interactive menu)

---

## QUICK REFERENCE

| Question | Answer |
|----------|--------|
| Where's the code? | `/Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo` |
| Which language for Urdu? | NotoNastaliq (Nastaliq script) |
| How to start dev? | `npm install && npm start && npm run ios` |
| How to build? | `eas build --platform ios` & `eas build --platform android` |
| How to update text? | Edit `data/english.js` or `data/urdu.js`, restart dev server |
| How to fix styling? | Edit component file (e.g., `components/BodyText.jsx`), restart |
| Status? | 70% complete, code ready, needs launch workflow |

---

**File created:** 2026-07-20  
**For use in:** Future Claude conversations  
**Maintained by:** Awais Nadeem
