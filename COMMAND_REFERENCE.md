# 🛠️ Umrah Companion — Terminal Command Reference (Copy & Paste Ready)

**Use this file to run commands in sequence. Just copy each section and paste into terminal.**

---

## PHASE 1: PREREQUISITES & SETUP (Day 1)

### 1.1 Verify Prerequisites

```bash
# Copy & paste this entire block into terminal:

echo "🔍 CHECKING PREREQUISITES..."
echo ""
echo "Node.js version:"
node --version
echo ""
echo "NPM version:"
npm --version
echo ""
echo "Expo CLI:"
expo --version
echo ""
echo "Git:"
git --version
echo ""
echo "Java (for Android):"
java -version 2>&1 | head -1
echo ""
echo "Xcode (for iOS):"
xcode-select -p 2>/dev/null && echo "✓ Xcode installed" || echo "⚠️  Xcode not found"
```

### 1.2 Navigate to Project

```bash
# Go to project directory
cd /Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo

# Verify you're in the right place
pwd
ls app.json package.json
```

### 1.3 Install Dependencies

```bash
# Install all npm packages
npm install

# This will take 2-3 minutes...
# ✓ When done, you should see: "added X packages"
```

### 1.4 Verify Project Structure

```bash
echo "📁 Verifying project structure..."
echo ""
echo "✓ App files:"
ls -la app/*.jsx | awk '{print $9}'
echo ""
echo "✓ Data files:"
ls -la data/*.js | awk '{print $9}'
echo ""
echo "✓ Font files:"
ls -la assets/fonts/*.ttf | awk '{print $9, "(" $5 ")"}'
echo ""
echo "✓ Important files:"
ls -la app.json package.json TERMINAL_WORKFLOW.md | awk '{print $9, "(" $5 ")"}'
```

---

## PHASE 2: CODE AUDIT (Day 1-2)

### 2.1 Lint & Security Check

```bash
# Run code quality checks
npm run lint

# Check for security vulnerabilities
npm audit

# Expected: Either "0 vulnerabilities" or minor issues you can accept
```

### 2.2 Data Completeness Audit

```bash
# Check content structure
node -e "
const en = require('./data/english.js').chapters;
const ur = require('./data/urdu.js').chapters;
console.log('📊 CONTENT AUDIT:');
console.log('English chapters:', en.length);
en.forEach(ch => {
  const pages = ch.pages.filter(p => p.type !== 'chapter_cover');
  console.log('  - ' + ch.title + ': ' + pages.length + ' pages');
});
console.log('Urdu chapters:', ur.length);
ur.forEach(ch => {
  const pages = ch.pages.filter(p => p.type !== 'chapter_cover');
  console.log('  - ' + ch.title + ': ' + pages.length + ' pages');
});
"

# Expected output:
# English chapters: 4
#   - Ihram: 5 pages
#   - Tawaf: 5 pages
#   - Sa'i: 3 pages
#   - Halq & Qasr: 3 pages
# Urdu chapters: 4
#   - احرام: 6 pages
#   - ... etc
```

### 2.3 Check for Missing Content

```bash
# Verify all pages have content
node -e "
const en = require('./data/english.js').chapters;
let errors = [];
en.forEach(ch => {
  ch.pages.forEach(p => {
    if (p.sections && p.sections.length === 0) {
      errors.push('Empty: ' + ch.title + ' page ' + p.id);
    }
  });
});
if (errors.length > 0) {
  console.log('⚠️  Found empty pages:', errors);
} else {
  console.log('✓ All pages have content');
}
"

# Expected: "✓ All pages have content"
```

### 2.4 Verify Fonts & Assets

```bash
# Check fonts exist
echo "📦 FONT FILES:"
ls -lh assets/fonts/*.ttf | awk '{printf "  %-40s %6s\n", $9, $5}'

# Expected:
#   ./assets/fonts/NotoNastaliqUrdu-Regular.ttf    517KB
#   ./assets/fonts/NotoNastaliqUrdu-Bold.ttf       518KB
#   ./assets/fonts/NotoNaskhArabic-Regular.ttf     XXX KB
#   ./assets/fonts/Poppins-Regular.ttf             XXX KB
#   etc.

# Check images
echo ""
echo "🖼️  IMAGE FILES:"
ls -lh assets/images/*.png | awk '{printf "  %-40s %6s\n", $9, $5}'
```

---

## PHASE 3: CREATE LEGAL DOCUMENTS (Day 2)

### 3.1 Create Docs Folder

```bash
# Create directory
mkdir -p docs

# Verify
ls -la docs/
```

### 3.2 Create Privacy Policy

```bash
# Create PRIVACY.md
cat > docs/PRIVACY.md << 'EOF'
# Privacy Policy

**Last Updated:** $(date +%Y-%m-%d)

## Overview
Umrah Companion is an educational app that respects your privacy.

## Data Collection
We collect NO personal data. The app only stores:
- Your language preference (English/Urdu) - stored locally on your device
- Your last read page - stored locally on your device  
- Theme preference (dark/light) - stored locally on your device

All data is stored **locally on your phone** using AsyncStorage. NO data is sent to external servers.

## No Tracking
- ✓ No analytics
- ✓ No ads
- ✓ No tracking cookies
- ✓ No third-party services

## Your Rights
You can delete all app data by uninstalling the app. All locally stored preferences will be removed.

## Contact
If you have privacy questions, contact: awaisnadeem548@gmail.com

## Changes
We may update this policy. Changes will be posted in the app.
EOF

echo "✓ PRIVACY.md created"
```

### 3.3 Create Terms of Service

```bash
# Create TERMS.md
cat > docs/TERMS.md << 'EOF'
# Terms of Service

**Last Updated:** $(date +%Y-%m-%d)

## Acceptance of Terms
By using this app, you agree to these terms.

## Educational Use Only
Umrah Companion is an **educational guide** for learning about Umrah pilgrimage. It is:
- NOT a substitute for live guidance from qualified Islamic scholars
- NOT professional religious advice
- FOR learning purposes only

## Disclaimer
We provide content in good faith, but:
- Always consult qualified Islamic scholars for religious rulings
- Follow guidance from your pilgrimage group/guide in Makkah
- The app is not liable for any misinterpretation or incorrect performance

## Content Rights
- English content based on authentic Islamic sources
- Urdu translation maintains authenticity
- Arabic Quranic verses and duas are used for educational purposes

## Prohibited Uses
You may NOT:
- Copy content for commercial use
- Modify or redistribute the app without permission
- Use content to mislead others about Islamic practices

## Limitation of Liability
This app is provided "as is" without warranties. We are not responsible for:
- App crashes or technical issues
- Misunderstanding of content
- Any issues during your Umrah

## Changes
We reserve the right to change these terms. Changes are effective immediately upon posting.

## Contact
Questions? Contact: awaisnadeem548@gmail.com
EOF

echo "✓ TERMS.md created"
```

### 3.4 Create Changelog

```bash
# Create CHANGELOG.md
cat > docs/CHANGELOG.md << 'EOF'
# Changelog

## [1.0.0] - $(date +%Y-%m-%d)

### Added
- Initial release of Umrah Companion
- Complete Umrah guide: Ihram, Tawaf, Sa'i, Halq/Qasr
- Bilingual support: English (LTR) and Urdu (RTL)
- Nastaliq typography for authentic Urdu rendering
- Dark/Light theme toggle
- Font size scaling for accessibility
- Persistent last-read position
- Table of contents with chapter navigation
- Diagram cards showing Ihram garments, Tawaf direction, Sa'i procedure
- Arabic dua text with Urdu translations

### Features
- ✓ Full Umrah preparation guide
- ✓ Step-by-step instructions
- ✓ RTL layout for Urdu
- ✓ Responsive design for mobile
- ✓ Offline functionality (all content bundled)
- ✓ Fast app startup

### Supported Platforms
- iOS 13+
- Android 5+
EOF

echo "✓ CHANGELOG.md created"
echo ""
ls -la docs/
```

---

## PHASE 4: SETUP EAS (DAY 2-3)

### 4.1 Login to Expo

```bash
# Authenticate with Expo
expo login

# Follow browser prompts to sign in
# (If you don't have an Expo account, create one)

# Verify login
expo whoami

# Expected: Shows your username
```

### 4.2 Initialize EAS

```bash
# Setup EAS for project
eas init

# Follow prompts:
# 1. Select "Create new project"
# 2. Choose project name (can press Enter for default)
# 3. Your project is now linked to EAS

# Verify
cat eas.json | head -20
```

### 4.3 Create EAS Configuration

```bash
# Create/update eas.json with production config
cat > eas.json << 'EOF'
{
  "cli": {
    "version": ">= 5.0.0",
    "promptToConfigurePushNotifications": false
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "ios": {
        "buildType": "app-store"
      },
      "android": {
        "buildType": "app-bundle"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "asciiProvider": "App Store Connect"
      }
    }
  }
}
EOF

echo "✓ eas.json created"
cat eas.json | head -30
```

---

## PHASE 5: BUILD iOS & ANDROID (DAY 3)

### ⚠️ IMPORTANT: This will take 30-45 minutes total

### 5.1 Build iOS

```bash
# ⏳ Start iOS build (10-15 minutes)
# This will:
# 1. Compile your React Native code
# 2. Generate iOS IPA
# 3. Upload to EAS cloud
# 4. Provide download link

echo "🍎 Starting iOS build..."
echo "⏳ This takes 10-15 minutes. Grab a coffee!"
echo ""

eas build --platform ios

# 📝 SAVE THE BUILD URL YOU SEE!
# It will look like: https://expo.dev/builds/...
# You'll need this to download the IPA later
```

### 5.2 Build Android

```bash
# ⏳ Start Android build (15-20 minutes)
# This will:
# 1. Compile your React Native code
# 2. Generate Android AAB (App Bundle)
# 3. Upload to EAS cloud
# 4. Provide download link

echo "🤖 Starting Android build..."
echo "⏳ This takes 15-20 minutes. Grab a coffee!"
echo ""

eas build --platform android

# 📝 SAVE THE BUILD URL YOU SEE!
# It will look like: https://expo.dev/builds/...
# You'll need this to download the AAB later
```

### 5.3 Check Build Status

```bash
# Monitor your builds
eas build:view

# You should see:
# - iOS build status
# - Android build status
# - Download links when complete

# Expected status: "FINISHED" (✓ success)
# If status is "FAILED", check the logs and fix any issues
```

### 5.4 Download Builds

```bash
# Once builds complete (wait for "FINISHED" status):

# Visit: https://expo.dev/builds
# 1. Click your iOS build → Download IPA
# 2. Click your Android build → Download AAB

# Save both files:
# ~/Downloads/UmrahCompanion-ios.ipa
# ~/Downloads/UmrahCompanion-android.aab

echo "📥 Download links available at: https://expo.dev/builds"
echo "Save these files for app store submission"
```

---

## PHASE 6: TEST LOCALLY (DAY 4 - OPTIONAL)

### 6.1 Test on iOS Simulator

```bash
# ⏳ Launch app on iOS Simulator (~2 minutes startup)
npm run ios

# Checklist while testing:
# [ ] App launches without crash
# [ ] English mode works
# [ ] Urdu mode works with RTL
# [ ] Dark theme toggles
# [ ] Light theme toggles
# [ ] Font size scaling works
# [ ] Can navigate chapters
# [ ] Last page persistence works

# Stop: Press Ctrl+C
```

### 6.2 Test on Android Emulator

```bash
# ⏳ Launch app on Android Emulator (~2 minutes startup)
npm run android

# Same checklist as iOS...

# Stop: Press Ctrl+C
```

---

## PHASE 7: APP STORE SETUP (DAY 4-5)

### 7.1 iOS App Store Connect Setup

```bash
cat << 'EOF'
📝 iOS APP STORE SETUP:

1. Go to: https://appstoreconnect.apple.com
2. Sign in with your Apple ID (create if needed)
3. Click "+ My Apps" → "New App"
4. Select:
   ✓ Platform: iOS
   ✓ Name: "Umrah Companion"
   ✓ Bundle ID: "com.umrahcompanion.app"
   ✓ SKU: "umrahcompanion"
   ✓ Access Level: "Full Access"
5. Click "Create"
6. Fill app information:
   ✓ Subtitle: "Step-by-step Islamic pilgrimage guide"
   ✓ Category: Reference
   ✓ Age Rating: 4+
   ✓ Privacy Policy: Link to your privacy policy
7. Click "Save"

Continue to: PHASE 8 (Upload Build)
EOF
```

### 7.2 Google Play Console Setup

```bash
cat << 'EOF'
📝 GOOGLE PLAY CONSOLE SETUP:

1. Go to: https://play.google.com/console
2. Sign in with Google account
3. Pay $25 one-time developer fee (card required)
4. Click "Create app"
5. Fill:
   ✓ App name: "Umrah Companion"
   ✓ Default language: English
   ✓ App type: Application
   ✓ Category: Books & Reference
   ✓ Content Rating: G/Everyone
6. Click "Create app"
7. Go to "All apps" to see your app
8. You'll fill more details in PHASE 8

Continue to: PHASE 8 (Upload Build)
EOF
```

---

## PHASE 8: UPLOAD BUILDS (DAY 5)

### 8.1 Upload iOS Build

```bash
cat << 'EOF'
📱 UPLOAD iOS BUILD TO APP STORE CONNECT:

Option A: Using Transporter (Recommended)
1. Install Transporter from App Store
2. Open Transporter
3. Sign in with Apple ID
4. Click "+" → Select IPA file
5. Click "Deliver"
6. Wait for upload confirmation

Option B: Using Command Line
xcrun altool --upload-app -f ~/Downloads/UmrahCompanion-ios.ipa -t ios -u [YOUR_APPLE_EMAIL] -p [APP_SPECIFIC_PASSWORD]

After upload:
1. Go to: https://appstoreconnect.apple.com
2. Select your app
3. Click Build → Select the uploaded build
4. Click "Next" → Fill remaining details
5. Submit for review

Continue to: PHASE 9 (Fill Store Details)
EOF
```

### 8.2 Upload Android Build

```bash
cat << 'EOF'
📱 UPLOAD ANDROID BUILD TO GOOGLE PLAY:

1. Go to: https://play.google.com/console
2. Select your app "Umrah Companion"
3. Go to: Release → Production
4. Click "Create new release"
5. Upload AAB:
   - Drag & drop ~/Downloads/UmrahCompanion-android.aab
   - OR click "Upload bundle"
6. Wait for validation (should show app size, etc.)
7. Click "Next"
8. Review & click "Save"

Don't publish yet! Continue to: PHASE 9 (Fill Store Details)
EOF
```

---

## PHASE 9: FILL STORE DETAILS (DAY 5)

### 9.1 Fill iOS App Store Connect

```bash
cat << 'EOF'
📋 FILL THESE FIELDS IN APP STORE CONNECT:

1. App Information → Localization
   - Language: English
   - Name: "Umrah Companion"
   - Subtitle: "Step-by-step Islamic pilgrimage guide"
   - Description: "Learn how to perform Umrah correctly. 4 complete chapters: Ihram, Tawaf, Sa'i, Halq/Qasr. Bilingual: English & Urdu with full RTL support. Includes diagrams, authentic guidance, and offline access."
   - Keywords: "umrah, guide, islamic, pilgrimage, urdu, bilingual"
   - Support URL: https://example.com/support (or your website)
   - Privacy Policy URL: https://example.com/privacy

2. App Preview & Screenshots
   - Screenshot set for each screen size
   - Upload 2-5 screenshots (1242×2208 pixels)
   - Screenshot 1: Home screen (English)
   - Screenshot 2: Reader (Urdu RTL)
   - Screenshot 3: Dark mode
   - Preview text: "Learn Umrah step by step"

3. General App Information
   - Category: Reference
   - Content Rights: Yes, content is owned/licensed
   - Age Rating: 4+

4. Build
   - Select the iOS build you uploaded
   - Click "Add for Review"

5. Submit for Review
   - Check "This app provides a wide range of content"
   - Check content policies agreement
   - Click "Submit for Review"

Expected review time: 24-48 hours
EOF
```

### 9.2 Fill Google Play Console

```bash
cat << 'EOF'
📋 FILL THESE FIELDS IN GOOGLE PLAY CONSOLE:

1. Store Listing → App Details
   - App name: "Umrah Companion"
   - Short description: "Complete Umrah guide in English & Urdu"
   - Full description:
     "Learn how to perform Umrah correctly with this comprehensive digital guide.
     
     ✓ 4 Complete Chapters
       • Ihram (Preparation & Sacred State)
       • Tawaf (Circling the Kaaba)
       • Sa'i (Walking between Safa & Marwah)
       • Halq/Qasr (Concluding Rituals)
     
     ✓ Features
       • Bilingual: English & Urdu
       • Full RTL support for Urdu
       • Step-by-step instructions
       • Helpful diagrams & illustrations
       • Arabic duas with translations
       • Customizable display (dark/light themes)
       • Font size adjustment
       • Offline access
     
     ✓ Perfect For
       • First-time Umrah pilgrims
       • Those preparing in advance
       • Seeking authentic Islamic guidance
     
     Note: This is an educational guide. Follow live guidance from qualified scholars during pilgrimage."
   
   - Category: Books & Reference
   - Content Rating: Everyone/4+

2. Screenshots
   - Upload 2-8 screenshots (1080×1920 pixels)
   - Feature graphic (1024×500 pixels)
   - App icon (512×512 pixels)

3. Privacy & Security
   - Privacy Policy: Link to your privacy policy
   - Data Safety:
     - No personal data collected
     - No financial information
     - No location data
     - No credentials

4. Pricing & Distribution
   - Pricing: Free
   - Countries: All (or select specific ones)
   - Device categories: Phones & Tablets

5. Release
   - Version name: "1.0.0"
   - Release notes: "First release: Complete Umrah guide in English and Urdu with full RTL support"
   - Click "Save"
   - DO NOT publish yet! Review everything first.
   - Then click "Submit"

Expected review time: 4-24 hours
EOF
```

---

## PHASE 10: LAUNCH! (DAY 6-7)

### 10.1 Monitor Review Status

```bash
# iOS Status
cat << 'EOF'
📊 Monitor iOS:
1. https://appstoreconnect.apple.com
2. Your app → TestFlight (optional beta)
3. Your app → App Store
4. Status: "Waiting for Review" → "In Review" → "Ready for Sale"
5. Check email for review decisions
EOF

# Android Status  
cat << 'EOF'
📊 Monitor Android:
1. https://play.google.com/console
2. Your app → Release → Production
3. Status: "Review in progress" → "Approved"
4. Check email for review decisions
EOF
```

### 10.2 Release to Stores

```bash
# iOS - When approved:
cat << 'EOF'
1. https://appstoreconnect.apple.com
2. Your app → App Store
3. Status should show "Ready for Sale" or "Pending Release"
4. Click "Release this version"
5. App goes live in App Store

Time to availability: Usually immediately, up to 24 hours
EOF

# Android - When approved:
cat << 'EOF'
1. https://play.google.com/console
2. Your app → Release → Production
3. Click "Review release"
4. Click "Confirm rollout"
5. App goes live in Play Store

Time to availability: Usually 2-4 hours (slower than iOS)
EOF
```

---

## PHASE 11: VERSION CONTROL (AFTER LAUNCH)

### 11.1 Tag Release

```bash
# Commit everything
git add -A
git commit -m "v1.0.0: Production release - iOS and Android builds submitted

- Complete Umrah guide with 4 chapters
- Bilingual English/Urdu with RTL support
- Nastaliq typography
- iOS build: SUBMITTED
- Android build: SUBMITTED

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

# Tag the release
git tag -a v1.0.0 -m "Release v1.0.0 - Initial production release"

# Push
git push origin main
git push origin v1.0.0

# Verify
git tag -l
git log --oneline | head -3
```

---

## 🚨 TROUBLESHOOTING

### Build Failed?

```bash
# Check build logs
eas build:view

# Common fixes:
npm cache clean --force
npm install --force
eas build --platform ios --no-cache
```

### Fonts Not Rendering?

```bash
# Verify fonts
ls -la assets/fonts/NotoNastaliq*.ttf

# Rebuild
expo prebuild --clean
eas build --platform ios --no-cache
```

### App Rejected?

```bash
# Check rejection email for specific reason
# Common reasons:
# 1. Missing privacy policy → Fix & resubmit
# 2. Crash on launch → Test & rebuild
# 3. Misleading description → Update description

# Resubmit after fixing
eas build --platform ios
# Upload new build to store
# Resubmit for review
```

---

## 📈 EXPECTED TIMELINE

```
Phase 1 (Setup):          2 hours
Phase 2 (Audit):          1 hour
Phase 3 (Legal docs):     1 hour
Phase 4 (EAS setup):      30 minutes
Phase 5 (Build):          45 minutes (mostly waiting)
Phase 6 (Local test):     30 minutes (optional)
Phase 7 (Store setup):    1 hour
Phase 8 (Upload):         30 minutes
Phase 9 (Fill details):   2 hours
Phase 10 (Wait/Launch):   24-72 hours (review time)
─────────────────────────────────
TOTAL ACTIVE TIME:        ~9 hours
TOTAL WAIT TIME:          ~2 days
```

---

## ✅ SUCCESS CHECKLIST

- [ ] All prerequisites installed
- [ ] Code audit passed
- [ ] Legal documents created
- [ ] EAS initialized
- [ ] iOS build completed & downloaded
- [ ] Android build completed & downloaded
- [ ] iOS uploaded to App Store Connect
- [ ] Android uploaded to Google Play Console
- [ ] Store details filled (both platforms)
- [ ] Screenshots uploaded (both platforms)
- [ ] Privacy policy & terms linked
- [ ] Builds submitted for review
- [ ] iOS approved & released
- [ ] Android approved & released
- [ ] Version tagged in git

---

**🎉 WHEN BOTH STORES SHOW "LIVE": YOU'RE LAUNCHED!**

Monitor reviews and plan v1.0.1 for any bugs found.
