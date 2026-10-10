# Umrah Companion — Launch Roadmap & Checklist

## 🚀 LAUNCH TIMELINE

```
Week 1: Device Testing & Polish
├─ [Tue] iOS build & simulator test
├─ [Wed] Android build & emulator test
├─ [Thu] Fix any rendering issues
└─ [Fri] Create privacy policy & ToS

Week 2: App Store Preparation
├─ [Mon-Tue] iOS TestFlight setup
├─ [Tue-Wed] Google Play Console setup
├─ [Wed-Thu] Screenshots & descriptions
└─ [Fri] Submit iOS to App Review

Week 3: Monitoring & Rollout
├─ [Mon] Monitor iOS review status
├─ [Tue] iOS approved → release to App Store
├─ [Tue-Wed] Final Android checks
├─ [Wed] Submit Android to Play Store
├─ [Thu] Announce on social media
└─ [Fri] Monitor reviews & feedback

Target Launch Date: ~3 weeks from today (Aug 10, 2026)
```

---

## 📋 PRE-LAUNCH CHECKLIST

### ✅ Code Complete
- [x] All 4 chapters with full content
- [x] English + Urdu with RTL support
- [x] Nastaliq typography for Urdu
- [x] Dark/Light themes
- [x] Reader settings (font size)
- [x] Persistent state (last page read)
- [x] Table of contents
- [x] Diagrams & Arabic text
- [x] Font consolidation completed
- [x] Content reorganization (Restrictions of Ihram)

### ⚠️ THIS WEEK: Testing

#### iOS Testing
- [ ] **Day 1 (Tue):** EAS Build or Expo Build for iOS
  ```bash
  eas build --platform ios
  # Wait for build (~10 min)
  # Download & open in Simulator (or email to device)
  ```
- [ ] Launch in iOS Simulator
- [ ] **Verification checklist:**
  - [ ] App launches without crashes
  - [ ] Home screen displays correctly
  - [ ] English language mode works
  - [ ] Urdu language mode works
  - [ ] RTL layout in Urdu is correct
  - [ ] Nastaliq text renders clearly
  - [ ] Dark theme toggle works
  - [ ] Light theme toggle works
  - [ ] Tap Ihram chapter → page loads
  - [ ] Navigate through chapters
  - [ ] Font size slider works
  - [ ] Last page persistence works (restart app, verify position)
  - [ ] Table of Contents opens
  - [ ] No crashes in 5-10 min of use

#### Android Testing
- [ ] **Day 2 (Wed):** EAS Build for Android
  ```bash
  eas build --platform android
  # Or: expo build:android
  ```
- [ ] Launch in Android Emulator
- [ ] **Same verification as iOS**
- [ ] **Additional:** RTL text direction verified on Android

#### Bug Triage
- [ ] Document any crashes with steps to reproduce
- [ ] Note text rendering issues (especially Nastaliq)
- [ ] Check for performance issues (slow scrolling, lag)
- [ ] Verify all icons display correctly

### ⚠️ NEXT WEEK: Legal & Compliance

#### Privacy & Legal Documents
- [ ] **Create Privacy Policy**
  - Outline data collected (language preference, last page)
  - Explain AsyncStorage usage
  - Clarify no external API calls
  - Mention no ads, no tracking
  
- [ ] **Create Terms of Service**
  - Fair use: for personal religious education
  - Content copyright (Islamic texts, diagrams)
  - Disclaimer: not a substitute for live guidance
  
- [ ] **Add to App**
  - Create `legal/` folder with `.md` files
  - Add "About" screen with links
  - Or: Link to web versions in settings

- [ ] **Verify Compliance**
  - [ ] No unlicensed Islamic content used (verify dengan PDF source)
  - [ ] Arabic script & Islamic text usage is educational
  - [ ] Images/diagrams have appropriate attribution if needed

#### App Metadata
- [ ] App name: "Umrah Companion" ✅
- [ ] Version: "1.0.0" ✅
- [ ] Build number: Increment per platform
- [ ] Description: Clear, concise (~50 words)
  - Example: "Complete step-by-step guide to performing Umrah. Bilingual English/Urdu with full RTL support. Includes preparation, intention, tawaf, sa'i, and halq/qasr steps with authentic Islamic guidance."

---

## 🍎 iOS APP STORE SUBMISSION

### Before Submission
- [ ] Build successful iOS IPA
- [ ] Test on iOS Simulator
- [ ] No crashes in extended testing
- [ ] Prepare 2 app store screenshots (iPhone)
  - Screenshot 1: Home screen (English)
  - Screenshot 2: Reader view (Urdu RTL)
  - Text overlay: "Complete Umrah Guide" + "Bilingual English/Urdu"

### App Store Connect Setup
- [ ] Create Apple Developer account (if needed)
- [ ] Add app to App Store Connect
- [ ] Create TestFlight group (internal testers)
- [ ] Upload build (automatic via EAS or manual)
- [ ] Fill in app information:
  - [ ] Name: "Umrah Companion"
  - [ ] Subtitle: "Step-by-step Islamic pilgrimage guide"
  - [ ] Description: ~500 chars explaining all features
  - [ ] Keywords: "umrah guide", "islamic", "pilgrimage", "urdu", "bilingual"
  - [ ] Category: "Reference" or "Education"
  - [ ] Age rating: 4+ (family-friendly religious content)
  - [ ] Privacy policy URL: Link to privacy.md or web version

### Version Info
- [ ] Version number: "1.0.0"
- [ ] Build number: "1"
- [ ] Release notes: "First release: Complete Umrah guide in English and Urdu"

### Review Guidelines
- [ ] No ads
- [ ] No in-app purchases
- [ ] No login required
- [ ] No external URLs (all content bundled)
- [ ] Religious content is educational (compliant)

### TestFlight Beta (Optional but Recommended)
- [ ] Build uploaded to TestFlight
- [ ] Send TestFlight link to 3-5 internal testers
- [ ] Collect feedback for 1-2 days
- [ ] Fix any critical issues
- [ ] Then submit to App Review

### Submission & Review
- [ ] Submit for App Review (Friday afternoon recommended)
- [ ] Typical review time: 24-48 hours
- [ ] Monitor email for review status
- [ ] Be ready to respond to rejection (if any)

---

## 🔵 GOOGLE PLAY STORE SUBMISSION

### Before Submission
- [ ] Build successful Android AAB (recommended) or APK
- [ ] Test on Android Emulator
- [ ] No crashes in extended testing
- [ ] Prepare 2 app store screenshots (phone)
  - Screenshot 1: Home screen (English)
  - Screenshot 2: Reader view (Urdu RTL)
  - Add captions: "Umrah Guide" + "English & Urdu"

### Google Play Console Setup
- [ ] Create Google Play Developer account (one-time $25 fee)
- [ ] Create app entry: "Umrah Companion"
- [ ] Set up internal testing track first

### App Information
- [ ] Title: "Umrah Companion"
- [ ] Short description: "Comprehensive Umrah guide in English & Urdu"
- [ ] Full description: ~4000 chars with features & content overview
- [ ] Screenshots: 2-8 high-quality phone screenshots
- [ ] Featured graphic: 1024×500px banner (promotional)
- [ ] Icon: 512×512px PNG
- [ ] Categories: "Books & Reference" or "Education"
- [ ] Content rating: Complete questionnaire (should be 4+)
- [ ] Privacy policy URL: Required for Play Store

### Technical Setup
- [ ] Build number: Increment each release
- [ ] Version name: "1.0.0"
- [ ] Version code: "1"
- [ ] APK or AAB upload: AAB is preferred (smaller)
- [ ] Supported locales: English (en), Urdu (ur)

### Testing Track
- [ ] Upload to "Internal Testing" track first
- [ ] Test for 1-2 days with internal team
- [ ] Fix any critical issues
- [ ] Then promote to "Closed Testing" → "Open Testing" → "Production"

### Submission
- [ ] Complete all required fields
- [ ] Review content policies (no hate speech, etc.)
- [ ] Accept distribution agreements
- [ ] Submit for review
- [ ] Typical review time: 2-4 hours for Google Play

---

## 🌐 WEB DEPLOYMENT (Optional for v1.0)

### Deploy to Production
- [ ] Choose hosting: Vercel, Netlify, or other
- [ ] Build: `npm run web` or `expo build:web`
- [ ] Deploy to production URL
- [ ] Test on web browsers (Chrome, Safari, Firefox)
- [ ] Verify responsive design on mobile browsers

### Optional: PWA Setup
- [ ] Add manifest.json with app metadata
- [ ] Add service worker for offline support
- [ ] Enable "Add to Home Screen" on mobile web

---

## 📱 PARALLEL: VERSION CONTROL & TAGGING

- [ ] Commit all changes: `git add . && git commit -m "v1.0.0: Launch version"`
- [ ] Create git tag: `git tag -a v1.0.0 -m "Release v1.0.0"`
- [ ] Push to remote: `git push origin main && git push origin v1.0.0`
- [ ] Document release notes in CHANGELOG.md

---

## 🎯 LAUNCH DAY CHECKLIST

### Morning (Launch)
- [ ] Final device testing (1-2 min on each platform)
- [ ] Verify app store listings are live
- [ ] Prepare social media announcements
- [ ] Check that download links work
- [ ] Notify stakeholders

### Post-Launch Monitoring
- [ ] Monitor app store reviews for 1 week
- [ ] Track crash reports (if using Sentry)
- [ ] Watch for negative reviews (respond professionally)
- [ ] Fix critical bugs within 24 hours
- [ ] Plan v1.0.1 patch for non-critical issues

---

## 📊 SUCCESS METRICS (First Week)

- [ ] 0 crashes reported
- [ ] 4.5+ star rating (target)
- [ ] 10+ reviews posted
- [ ] No critical bugs requiring emergency patch
- [ ] Positive feedback on RTL Urdu support
- [ ] No Apple/Google policy violations

---

## 🐛 KNOWN ISSUES TO MONITOR

1. **Nastaliq Font Rendering**
   - Monitor for rendering issues on different devices
   - If issues arise, may need to adjust font sizes or line heights
   - Fallback: Document workarounds in v1.0.1

2. **RTL Layout Edge Cases**
   - Some rare UI elements might not flip correctly
   - Test thoroughly before launch
   - Fix in patch if discovered post-launch

3. **Web Platform Limitations**
   - Web version may have interaction issues (known React Native limitation)
   - Acceptable for v1.0 (focus on mobile first)
   - Improve in v1.1 if needed

---

## 📌 POST-LAUNCH: v1.0.1 & v1.1 Planning

### v1.0.1 (If Needed — Patch)
- Bug fixes from user reports
- Minor UI improvements
- Crash fixes
- Released within 1 week if critical issues

### v1.1 (Future — Feature Release)
- Search functionality
- Bookmarks feature
- Additional language support (optional)
- Performance optimizations
- Timeline: 2-4 weeks post-v1.0

---

## 📞 SUPPORT & FEEDBACK

- [ ] Set up app store response template for reviews
- [ ] Monitor app store rating trends
- [ ] Collect user feedback for roadmap
- [ ] Plan monthly updates (if needed)

---

## 🎓 TRAINING MATERIALS (Optional)

If planning to promote the app:
- [ ] Create quick start guide (1 page PDF)
- [ ] Record demo video (2-3 min YouTube)
- [ ] Write blog post about app features
- [ ] Share on relevant Islamic community forums

---

## SUMMARY: CRITICAL PATH

**The bare minimum to ship v1.0:**

1. ✅ Code complete (done)
2. ⏳ **THIS WEEK:**
   - Test on iOS (1-2 days)
   - Test on Android (1-2 days)
   - Fix any critical bugs (1 day)
   - Create privacy policy (1 day)
3. **NEXT WEEK:**
   - iOS TestFlight (1 day)
   - iOS App Store submit (1 day, wait for review ~48h)
   - Android Play Store submit (1 day, wait for review ~4h)
4. ✅ Launch when both stores approve

**Total time to launch: ~2-3 weeks**

---

**Good luck with the launch! 🚀**

Last updated: 2026-07-20
