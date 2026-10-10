# 🚀 START HERE — Terminal-Based Launch Guide

**Goal:** Launch Umrah Companion on iOS & Android app stores in 2-3 weeks  
**Method:** 100% terminal commands (copy & paste)  
**Total time:** ~9 hours active work + 2-3 days waiting for app store reviews

---

## QUICK START (5 Minutes)

### 1. Read These Three Documents (In Order)

```bash
# 1. This file (you are here) — overview
# 2. TERMINAL_WORKFLOW.md — complete instructions with explanations
# 3. COMMAND_REFERENCE.md — copy-paste ready commands
```

### 2. Open Terminal & Navigate to Project

```bash
cd /Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo

# Verify you're in the right place
pwd  # Should show: /Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo
ls app.json  # Should show: app.json
```

### 3. That's It! Follow the Phases Below

---

## 3-PHASE LAUNCH PLAN

### PHASE 1: SETUP & AUDIT (Days 1-2, ~4 hours)

**What you'll do:**
- Verify prerequisites (Node, Expo, Git, Xcode, Java)
- Audit code quality & data completeness
- Create legal documents (privacy policy, terms)
- Setup EAS (Expo App Services)

**Expected time:** 4 hours  
**Commands to run:** See COMMAND_REFERENCE.md PHASE 1-4

**Checklist:**
- [ ] npm install completed
- [ ] npm run lint passed
- [ ] All content verified
- [ ] docs/ folder created with PRIVACY.md & TERMS.md
- [ ] expo login successful
- [ ] eas init completed

---

### PHASE 2: BUILD & TEST (Days 3-4, ~3 hours)

**What you'll do:**
- Build iOS (automated, 10-15 min)
- Build Android (automated, 15-20 min)
- Test on simulators/emulators (optional)
- Download IPA & AAB files

**Expected time:** 45 min building + 2 hours testing (optional)  
**Commands to run:** See COMMAND_REFERENCE.md PHASE 5-6

**Key URLs to Save:**
- iOS build: https://expo.dev/builds/ (save the iOS build URL)
- Android build: https://expo.dev/builds/ (save the Android build URL)

**Checklist:**
- [ ] eas build --platform ios completed
- [ ] eas build --platform android completed
- [ ] IPA downloaded from EAS
- [ ] AAB downloaded from EAS
- [ ] (Optional) Tested on iOS simulator
- [ ] (Optional) Tested on Android emulator

---

### PHASE 3: APP STORE SUBMISSION (Days 5-7, ~2 hours + waiting)

**What you'll do:**
- Create app entries in iOS App Store Connect & Google Play Console
- Upload builds to both stores
- Fill app details (descriptions, screenshots, privacy policy)
- Submit for review
- Monitor approval status

**Expected active time:** 2 hours  
**Expected review time:** 24-48 hours (iOS) + 4-24 hours (Android)  
**Commands to run:** See COMMAND_REFERENCE.md PHASE 7-10

**Checklist:**
- [ ] App Store Connect account created
- [ ] Google Play Console account created ($25 paid)
- [ ] iOS build uploaded to App Store Connect
- [ ] Android build uploaded to Google Play Console
- [ ] App details filled (name, description, keywords)
- [ ] Screenshots uploaded (2-5 per platform)
- [ ] Privacy policy URL added
- [ ] Age rating selected (4+)
- [ ] Submitted iOS for review
- [ ] Submitted Android for review
- [ ] Saved approval status URLs
- [ ] Released iOS when approved
- [ ] Released Android when approved

---

## HOW TO USE THE COMMAND REFERENCE

**COMMAND_REFERENCE.md** is organized by phase with copy-paste ready commands:

### Example: How to Use It

```bash
# 1. Open COMMAND_REFERENCE.md
vim COMMAND_REFERENCE.md  # or use your text editor

# 2. Find "PHASE 1" section
# 3. Copy a command block (the one starting with ```bash)
# 4. Paste into terminal
# 5. Press Enter
# 6. Wait for completion
# 7. Move to next command

# Example from COMMAND_REFERENCE.md:
# ──────────────────────────────────
# ### 1.1 Verify Prerequisites
# ```bash
# echo "🔍 CHECKING PREREQUISITES..."
# # ... more commands ...
# ```
# ──────────────────────────────────
#
# You copy everything between the ```bash markers and paste into terminal
```

---

## DETAILED WORKFLOW

### Day 1: Setup & Audit

```bash
# Open terminal
cd /Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 1.1: Verify Prerequisites
# - PHASE 1.2: Navigate to Project
# - PHASE 1.3: Install Dependencies
# - PHASE 1.4: Verify Project Structure

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 2.1: Lint & Security Check
# - PHASE 2.2: Data Completeness Audit
# - PHASE 2.3: Check for Missing Content
# - PHASE 2.4: Verify Fonts & Assets

# Time: ~2 hours
```

### Day 2: Legal Docs & EAS Setup

```bash
# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 3.1: Create Docs Folder
# - PHASE 3.2: Create Privacy Policy
# - PHASE 3.3: Create Terms of Service
# - PHASE 3.4: Create Changelog

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 4.1: Login to Expo
# - PHASE 4.2: Initialize EAS
# - PHASE 4.3: Create EAS Configuration

# Time: ~2 hours
```

### Day 3: Build iOS & Android

```bash
# ⏳ This will take 30-45 minutes, mostly waiting

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 5.1: Build iOS
#   (Wait 10-15 minutes for completion)

# While iOS is building, open a NEW terminal tab and run:
# - PHASE 5.2: Build Android
#   (Wait 15-20 minutes for completion)

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 5.3: Check Build Status
# - PHASE 5.4: Download Builds

# 📝 SAVE THE BUILD URLS!

# Time: 45 min active + waiting
```

### Day 4: Optional Testing

```bash
# Optional: Test on simulators to verify everything works

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 6.1: Test on iOS Simulator (optional)
# - PHASE 6.2: Test on Android Emulator (optional)

# Time: 30-60 min (optional)
```

### Day 5: Store Setup & Upload

```bash
# Create app entries in both stores

# Copy information from COMMAND_REFERENCE.md:
# - PHASE 7.1: iOS App Store Connect Setup (web browser)
# - PHASE 7.2: Google Play Console Setup (web browser)

# Upload builds to stores

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 8.1: Upload iOS Build
# - PHASE 8.2: Upload Android Build

# Time: 1.5-2 hours
```

### Days 6-7: Fill Details & Submit

```bash
# Fill app store details

# Read & follow instructions in COMMAND_REFERENCE.md:
# - PHASE 9.1: Fill iOS App Store Connect
# - PHASE 9.2: Fill Google Play Console

# This is done in web browser (App Store Connect & Play Console)

# Time: 2 hours
# Expected review time: 24-72 hours
```

### Days 8-10: Monitor & Launch

```bash
# Monitor review status

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 10.1: Monitor Review Status
# - PHASE 10.2: Release to Stores

# When both stores approve, your app is LIVE! 🎉

# Copy commands from COMMAND_REFERENCE.md:
# - PHASE 11.1: Tag Release in Git

# Time: 10-15 min per day monitoring
```

---

## KEY DOCUMENTS IN THIS DIRECTORY

```
UmrahCompanionExpo/
├── START_HERE.md ← YOU ARE HERE
├── TERMINAL_WORKFLOW.md ← Read this for detailed explanations
├── COMMAND_REFERENCE.md ← Copy-paste commands here
│
├── app.json ← Update with your details
├── eas.json ← Already configured
├── package.json ← Already configured
│
├── docs/ ← Will be created
│   ├── PRIVACY.md
│   ├── TERMS.md
│   └── CHANGELOG.md
│
└── [code files]
    ├── app/
    ├── components/
    ├── data/
    ├── context/
    └── assets/
```

---

## PREREQUISITES CHECK (Run This First)

```bash
# Copy this entire block and paste into terminal:

cd /Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo

echo "🔍 PREREQUISITES CHECK:"
echo ""
echo "✓ Node.js: $(node --version 2>/dev/null || echo '❌ NOT FOUND')"
echo "✓ NPM: $(npm --version 2>/dev/null || echo '❌ NOT FOUND')"
echo "✓ Git: $(git --version 2>/dev/null || echo '❌ NOT FOUND')"
echo "✓ Expo: $(expo --version 2>/dev/null || echo '❌ NOT FOUND')"
echo "✓ Xcode: $(xcode-select -p 2>/dev/null && echo 'Found' || echo '❌ NOT FOUND')"
echo ""
echo "If any show ❌, run: npm install -g eas-cli expo-cli"
echo "Then re-run this check."
```

---

## COMMON QUESTIONS

### Q: How long will this take?
**A:** ~9 hours active work spread over 2-3 weeks. Most waiting is app store reviews (24-72 hours).

### Q: Do I need to know React Native?
**A:** No! All commands are copy-paste from COMMAND_REFERENCE.md. Just follow them in order.

### Q: What if a build fails?
**A:** Check TROUBLESHOOTING in COMMAND_REFERENCE.md or TERMINAL_WORKFLOW.md.

### Q: Can I do this on Windows/Linux?
**A:** Mostly, but iOS requires macOS. Android should work on any system.

### Q: What if the app store rejects my app?
**A:** Read the rejection email → Fix the issue → Resubmit. Usually just a 1-hour fix.

### Q: How do I know if my build was successful?
**A:** Visit https://expo.dev/builds and look for "FINISHED" status.

---

## NEXT STEPS

### Right Now (Next 5 Minutes)

```bash
# 1. Read this document fully (you're almost done!)

# 2. Open TERMINAL_WORKFLOW.md for detailed context:
less TERMINAL_WORKFLOW.md  # or use your text editor

# 3. Understand the overall flow

# 4. Open COMMAND_REFERENCE.md
less COMMAND_REFERENCE.md  # or use your text editor
```

### Today (Next 2 Hours)

```bash
# 1. Run PHASE 1 commands (prerequisites & verification)
# 2. Run PHASE 2 commands (audit)
# 3. Ensure all checks pass ✓

# If any fails, see TROUBLESHOOTING section
```

### Tomorrow (Next 2 Hours)

```bash
# 1. Run PHASE 3 commands (legal docs)
# 2. Run PHASE 4 commands (EAS setup)
# 3. Be ready to build on Day 3
```

### Day 3 (45 Minutes + Waiting)

```bash
# 1. Run PHASE 5 commands (build iOS & Android)
# 2. Save the build URLs
# 3. Wait for builds to complete
# 4. Download IPA & AAB files
```

### Days 4-7 (2-3 Hours Per Day)

```bash
# 1. (Optional) Test on simulators
# 2. Setup app store accounts
# 3. Upload builds
# 4. Fill app store details
# 5. Submit for review
# 6. Monitor review status
# 7. Release when approved
```

---

## FINAL CHECKLIST

- [ ] Navigated to project directory
- [ ] Read this file (START_HERE.md)
- [ ] Understood the 3-phase plan
- [ ] Have COMMAND_REFERENCE.md open
- [ ] Ready to copy-paste commands

**🎯 YOU ARE READY TO START!**

**Next action:** Scroll to "PHASE 1" in COMMAND_REFERENCE.md and start copying commands.

---

## SUPPORT

If you get stuck:

1. **Check TROUBLESHOOTING** in COMMAND_REFERENCE.md or TERMINAL_WORKFLOW.md
2. **Read the error message** carefully — it usually tells you what to fix
3. **Restart the command** or **move to the next command** if needed
4. **Build-specific issues?** Check https://expo.dev/builds for detailed logs

---

**🚀 Let's launch this app!**

**Start with COMMAND_REFERENCE.md → PHASE 1**
