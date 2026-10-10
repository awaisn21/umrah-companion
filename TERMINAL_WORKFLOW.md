# 🚀 Umrah Companion — Complete Terminal Workflow to Launch

**Goal:** Take the app from 70% → 100% ready for iOS & Android app stores  
**Method:** 100% terminal-based (no desktop app UI)  
**Timeline:** 2-3 weeks  
**Target:** Production-ready builds for both platforms

---

## SECTION 1: PRE-REQUISITES & SETUP

### 1.1 What You Need Installed

```bash
# Check Node.js (should be v18+)
node --version
npm --version

# Check Expo CLI
expo --version
# If not installed:
npm install -g expo-cli eas-cli

# For iOS builds, you need:
# - macOS (you have this)
# - Xcode (for simulator)
xcode-select --install  # If not already installed

# For Android, you need:
# - Android Studio or Android SDK
# - Java Development Kit (JDK 11+)
java -version

# Verify git
git --version
```

### 1.2 Verify Your Project Structure

```bash
cd /Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo

# Check essential files exist
ls -la app.json package.json
ls data/english.js data/urdu.js
ls assets/fonts/NotoNastaliq*.ttf
ls context/ThemeContext.tsx
```

### 1.3 Install Dependencies (if not done)

```bash
# Install all npm packages
npm install

# Verify build works
npm run web -- --offline  # Quick web build check (don't need running server)
```

---

## SECTION 2: COMPLETE AUDIT (Terminal Commands)

### 2.1 Code Quality Audit

```bash
# ✅ Check for syntax errors
npm run lint

# ✅ Check dependency vulnerabilities
npm audit

# ✅ Check bundle size (estimate)
npx react-native-bundle-visualizer

# ✅ List all source files
find app components context data -name "*.jsx" -o -name "*.tsx" | wc -l
echo "Total files: $(find app components context data -type f | wc -l)"

# ✅ Check for console.log and debug code
grep -r "console\." app components --include="*.jsx" --include="*.tsx" | grep -v "node_modules" || echo "✓ No console logs found"

# ✅ Check for TODO/FIXME comments
grep -r "TODO\|FIXME" app components data --include="*.jsx" --include="*.tsx" || echo "✓ No TODOs found"
```

### 2.2 Data Completeness Audit

```bash
# ✅ Verify content structure
node -e "
const en = require('./data/english.js').chapters;
const ur = require('./data/urdu.js').chapters;
console.log('📊 CONTENT AUDIT:');
console.log('English chapters:', en.length);
en.forEach(ch => {
  const pages = ch.pages.filter(p => p.type !== 'chapter_cover');
  console.log('  -', ch.title, ':', pages.length, 'pages');
});
console.log('Urdu chapters:', ur.length);
ur.forEach(ch => {
  const pages = ch.pages.filter(p => p.type !== 'chapter_cover');
  console.log('  -', ch.title, ':', pages.length, 'pages');
});
"

# ✅ Check for missing sections or empty data
node -e "
const en = require('./data/english.js').chapters;
let errors = [];
en.forEach(ch => {
  ch.pages.forEach(p => {
    if (p.sections && p.sections.length === 0) {
      errors.push(\`Empty page: \${ch.title} page \${p.id}\`);
    }
  });
});
if (errors.length > 0) {
  console.log('⚠️  Found empty pages:', errors);
} else {
  console.log('✓ All pages have content');
}
"

# ✅ Verify fonts are present
echo "📦 FONT FILES:"
ls -lh assets/fonts/*.ttf | awk '{print $9, "(" $5 ")"}'

# ✅ Verify images/assets
echo "🖼️  IMAGE FILES:"
ls -lh assets/images/*.png 2>/dev/null | awk '{print $9, "(" $5 ")"}'
```

### 2.3 Configuration Audit

```bash
# ✅ Check app.json is valid
node -e "console.log(JSON.parse(require('fs').readFileSync('app.json', 'utf8')), null, 2)" | head -30

# ✅ Check package.json dependencies
echo "📦 KEY DEPENDENCIES:"
grep -E '"expo"|"react"|"react-native"|"expo-router"' package.json

# ✅ Check if TypeScript is configured (optional)
ls -la tsconfig.json 2>/dev/null || echo "⚠️  No tsconfig.json (optional)"

# ✅ Check environment files
echo "🔐 ENVIRONMENT CONFIG:"
ls -la .env* 2>/dev/null || echo "ℹ️  No .env files (not needed for this app)"
```

### 2.4 Test Build (Dry Run)

```bash
# ✅ Test if iOS build would work (dry run)
echo "Testing iOS build config..."
eas build --platform ios --dry-run 2>&1 | head -50

# ✅ Test if Android build would work (dry run)
echo "Testing Android build config..."
eas build --platform android --dry-run 2>&1 | head -50

# ✅ Quick web build test
echo "Testing web build..."
npm run web -- --offline
# Press Ctrl+C to stop
```

---

## SECTION 3: REQUIRED DOCUMENTS & FILES

### 3.1 Create Legal Documents

```bash
# Create docs folder
mkdir -p docs

# ✅ Create PRIVACY.md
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
If you have privacy questions, contact: [your email]

## Changes
We may update this policy. Changes will be posted in the app.
EOF

# ✅ Create TERMS.md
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
Questions? Contact: [your email]
EOF

# ✅ Create CHANGELOG.md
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

---

## Future Plans (v1.1+)
- Search functionality
- Bookmarks/favorites
- Audio pronunciation guide
- Additional language support
- Performance optimizations
EOF

echo "✅ Legal documents created in docs/"
ls -la docs/
```

### 3.2 Update app.json with Complete Metadata

```bash
# ✅ Create backup
cp app.json app.json.backup

# ✅ Update app.json with complete info
cat > app.json << 'EOF'
{
  "expo": {
    "name": "Umrah Companion",
    "slug": "umrahcompanion",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/kaaba.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/images/splash_bg.png",
      "resizeMode": "cover",
      "backgroundColor": "#F3E9DA"
    },
    "ios": {
      "supportsTabletMode": true,
      "bundleIdentifier": "com.umrahcompanion.app",
      "buildNumber": "1",
      "infoPlist": {
        "NSLocalizedDescription": "Complete step-by-step guide to performing Umrah pilgrimage",
        "UIRequiredDeviceCapabilities": ["armv7"]
      }
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/kaaba.png",
        "backgroundColor": "#F3E9DA"
      },
      "permissions": ["READ_EXTERNAL_STORAGE", "WRITE_EXTERNAL_STORAGE"],
      "package": "com.umrahcompanion.app",
      "versionCode": 1,
      "targetSdkVersion": 33,
      "minSdkVersion": 21
    },
    "web": {
      "favicon": "./assets/images/kaaba.png"
    },
    "plugins": [
      [
        "expo-font",
        {
          "fonts": [
            "./assets/fonts/Poppins-Regular.ttf",
            "./assets/fonts/Poppins-Medium.ttf",
            "./assets/fonts/Poppins-Bold.ttf",
            "./assets/fonts/NotoNastaliqUrdu-Regular.ttf",
            "./assets/fonts/NotoNastaliqUrdu-Bold.ttf",
            "./assets/fonts/NotoNaskhArabic-Regular.ttf",
            "./assets/fonts/NotoNaskhArabic-Bold.ttf"
          ]
        }
      ]
    ],
    "assetBundlePatterns": ["**/*"],
    "description": "Complete step-by-step guide to performing Umrah in English and Urdu with full right-to-left support and authentic Islamic content."
  }
}
EOF

echo "✅ app.json updated"
cat app.json | head -20
```

---

## SECTION 4: BUILD & TEST PIPELINE

### 4.1 Setup EAS (Expo Application Services)

```bash
# ✅ Login to Expo
npm login
# or
expo login
# Follow browser prompts to authenticate

# ✅ Verify authentication
expo whoami

# ✅ Link project to EAS (one-time setup)
eas init
# Follow prompts to create new project
```

### 4.2 Create EAS Config (eas.json)

```bash
# ✅ Create eas.json for build configuration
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
      },
      "android": {
        "androidPackage": "com.umrahcompanion.app"
      }
    }
  }
}
EOF

echo "✅ eas.json created"
```

### 4.3 Build for iOS

```bash
# ⏳ Start iOS production build (takes 10-15 min)
echo "🍎 Starting iOS build..."
eas build --platform ios --auto-submit=false

# This will:
# 1. Compile React Native code for iOS
# 2. Generate IPA file
# 3. Upload to EAS cloud
# 4. Provide download link

# 🔗 You'll get a URL like:
# https://expo.dev/builds/...

# ✅ Save this URL
echo "📝 SAVE YOUR iOS BUILD URL ABOVE"

# To download IPA locally:
# Visit the URL and download the IPA
# Then upload to App Store Connect manually

# Or simulate the build locally (requires Xcode):
# eas build --platform ios --local
```

### 4.4 Build for Android

```bash
# ⏳ Start Android production build (takes 15-20 min)
echo "🤖 Starting Android build..."
eas build --platform android --auto-submit=false

# This will:
# 1. Compile React Native code for Android
# 2. Generate AAB (Android App Bundle)
# 3. Upload to EAS cloud
# 4. Provide download link

# 🔗 You'll get a URL like:
# https://expo.dev/builds/...

# ✅ Save this URL
echo "📝 SAVE YOUR Android BUILD URL ABOVE"
```

### 4.5 Test Builds Locally (Optional)

```bash
# 📱 Test iOS on simulator
npm run ios
# This launches iOS Simulator and your app

# Checklist:
# [ ] App launches without crash
# [ ] English mode works
# [ ] Urdu mode works with RTL layout
# [ ] Dark theme toggles
# [ ] Light theme toggles
# [ ] Font size scaling works
# [ ] Navigation works
# [ ] Last page persistence works

# Stop: Press Ctrl+C

# 📱 Test Android on emulator
npm run android
# This launches Android Emulator and your app
# (Same verification checklist as iOS)

# Stop: Press Ctrl+C
```

---

## SECTION 5: APP STORE SETUP & SUBMISSION

### 5.1 iOS App Store

#### Step 1: Create Apple Developer Account & App

```bash
# 🍎 Go to: https://appstoreconnect.apple.com
# Instructions in terminal:

cat << 'EOF'
📝 iOS APP STORE SETUP:

1. Go to https://appstoreconnect.apple.com
2. Sign in with Apple ID (create if needed)
3. Click "+ My Apps" → "New App"
4. Select:
   - Platform: iOS
   - Name: "Umrah Companion"
   - Bundle ID: "com.umrahcompanion.app" (from app.json)
   - SKU: "umrahcompanion" (can be any unique string)
   - Access Level: "Full Access"
5. Click "Create"

6. You'll see the app page. Now fill:
   - App Information → Privacy Policy URL: (link to docs/PRIVACY.md or web version)
   - Pricing and Availability → Availability: Select regions
   - Category: "Reference" or "Books & Reference"
   - Rating: Age 4+

7. Click "Save"
EOF
```

#### Step 2: Prepare App Store Screenshots & Info

```bash
# 📸 You need 2-5 screenshots for each screen size
# For now, create placeholder text file:

mkdir -p screenshots_ios

cat > screenshots_ios/README.md << 'EOF'
# iOS App Store Screenshots

Create screenshots (1242×2208 pixels) showing:

Screenshot 1: Home screen (English mode)
- Show the app title and chapter list
- Text: "Learn Umrah step-by-step"

Screenshot 2: Reader view (Urdu RTL)
- Show chapter content with RTL layout
- Text: "Available in English & Urdu"

Screenshot 3: Dark mode
- Show dark theme
- Text: "Customizable display"

Use Figma or Sketch to create these, or take them from simulator.
EOF

echo "ℹ️  Screenshot guide created. Create actual images and upload to App Store Connect."
```

#### Step 3: Upload Build to App Store Connect

```bash
# ⏳ After build completes:
# 1. Download IPA from EAS build URL
# 2. Or use Transporter app to upload directly

# Using Transporter (recommended):
cat << 'EOF'
📱 UPLOAD TO APP STORE CONNECT:

1. Download Transporter app from App Store
2. Sign in with Apple ID
3. Click "+" → Select IPA file from EAS build
4. Click "Deliver"
5. Wait for upload to complete
6. Check https://appstoreconnect.apple.com

Alternatively, use xcrun command:
xcrun altool --upload-app -f path/to/IPA -t ios -u [email] -p [password]
EOF

# Or directly in App Store Connect:
# Build → Select iOS build → Submit for Review
```

#### Step 4: Fill App Store Connect Details

```bash
cat << 'EOF'
📋 APP STORE CONNECT - FILL THESE FIELDS:

1. App Information
   ✓ App Name: "Umrah Companion"
   ✓ Privacy Policy URL: https://yourdomain.com/privacy (or link to docs/PRIVACY.md)
   ✓ App Category: Reference

2. App Preview & Screenshots
   ✓ Upload 2-5 screenshots
   ✓ Write appealing preview text

3. General App Information
   ✓ Subtitle: "Step-by-step Islamic pilgrimage guide"
   ✓ Description: "Learn how to perform Umrah properly with this comprehensive guide. Available in English and Urdu with clear instructions, diagrams, and authentic Islamic guidance. Perfect for first-time pilgrims."
   ✓ Keywords: umrah, guide, islamic, pilgrimage, urdu, bilingual
   ✓ Support URL: https://yourdomain.com/support
   ✓ Marketing URL: https://yourdomain.com (optional)

4. Version Release Information
   ✓ Version Release Notes: "First release: Complete Umrah guide in English and Urdu with full RTL support"

5. Ratings
   ✓ Age Rating: 4+ (family-friendly religious content)
   ✓ Content Rights: Confirm you own/licensed the content

6. Build
   ✓ Select the build you uploaded
   ✓ Click "Add for Review"

7. Submit for Review
   ✓ Agree to content policies
   ✓ Click "Submit for Review"

Expected Review Time: 24-48 hours
EOF
```

### 5.2 Google Play Store

#### Step 1: Create Play Console Account & App

```bash
# 🤖 Go to: https://play.google.com/console
# Instructions:

cat << 'EOF'
📝 GOOGLE PLAY SETUP:

1. Go to https://play.google.com/console
2. Sign in with Google account
3. Pay one-time $25 developer fee (one time for all future apps)
4. Click "Create app"
5. Fill:
   - App name: "Umrah Companion"
   - Default language: English
   - App type: Application
   - Category: Books & Reference or Education
   - Content Rating: Select G/4+
6. Click "Create app"

7. You're now on app overview page
EOF
```

#### Step 2: Prepare Play Store Screenshots & Info

```bash
mkdir -p screenshots_android

cat > screenshots_android/README.md << 'EOF'
# Android App Store Screenshots

Create screenshots (1080×1920 pixels) showing:

Screenshot 1: Home screen
Screenshot 2: Reader view
Screenshot 3: Dark mode

For Google Play, you need:
- Short description (80 chars)
- Full description (4000 chars)
- Feature graphic (1024×500 pixels)
- App icon (512×512 pixels)
- 2-8 screenshots
EOF

echo "ℹ️  Create these and upload to Play Console"
```

#### Step 3: Upload Build to Play Console

```bash
# ⏳ After Android build completes:
# 1. Download AAB from EAS build URL

# In Google Play Console:
# Go to: Release → Production → Upload AAB
# Then select your AAB file

cat << 'EOF'
📱 UPLOAD AAB TO GOOGLE PLAY:

1. Download AAB from EAS build URL
2. In Play Console: Release → Production
3. Click "Create new release"
4. Upload AAB file
5. Review app bundle (it will show app size, supported devices, etc.)
6. Click "Next"
7. Review release notes and click "Save"
EOF
```

#### Step 4: Fill Play Console Details

```bash
cat << 'EOF'
📋 GOOGLE PLAY CONSOLE - FILL THESE FIELDS:

1. Store Listing
   ✓ App name: "Umrah Companion"
   ✓ Short description: "Complete step-by-step Umrah guide in English & Urdu"
   ✓ Full description: 
     "Learn how to perform Umrah correctly with Umrah Companion, your complete digital guide.
     
     Features:
     • Full Umrah journey: From Ihram to Halq/Qasr
     • Bilingual: English and Urdu with full right-to-left support
     • Clear instructions with diagrams and Islamic guidance
     • Customizable display: Dark/light modes, font sizing
     • Offline access: All content bundled in app
     • Authentic Islamic content based on reliable sources
     
     Perfect for:
     • First-time pilgrims preparing for Umrah
     • Pilgrims wanting to learn steps beforehand
     • Those seeking proper Islamic guidance
     
     Note: This is an educational guide. Always follow live guidance from qualified scholars during Hajj/Umrah.
     
     Available in: English, Urdu"
   
   ✓ Screenshots: Upload 2-8 images (1080×1920)
   ✓ Feature graphic: Upload 1024×500 image
   ✓ App icon: Upload 512×512 image
   ✓ Video URL: (optional) YouTube link to demo

2. Content Rating
   ✓ Fill questionnaire: Rating 4+ (family-friendly)

3. App Content
   ✓ Target audience: Everyone / Teens
   ✓ Content guidelines: No violence, adult content, etc.
   ✓ Data safety: 
     - No personal data collected
     - No internet access needed
     - All data stored locally
   ✓ Privacy policy URL: Link to your privacy policy

4. Release
   ✓ Add release notes: "First release: Complete Umrah guide"
   ✓ Release name: "1.0.0"
   ✓ Select countries for distribution (select "All countries")

5. Price
   ✓ App is free
   ✓ Or paid (optional, set price)

6. Submit Review
   ✓ Click "Review summary"
   ✓ Click "Submit app"

Expected Review Time: 4-24 hours (usually faster than iOS)
EOF
```

---

## SECTION 6: COMPLETE TERMINAL WORKFLOW (All-in-One)

### 6.1 Quick Reference Script

```bash
#!/bin/bash
# Save as: build_and_deploy.sh

set -e  # Exit on error

PROJECT_DIR="/Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo"
cd "$PROJECT_DIR"

echo "🚀 UMRAH COMPANION — BUILD & DEPLOY WORKFLOW"
echo "==========================================="

# Step 1: Audit
echo ""
echo "📊 STEP 1: AUDIT..."
npm run lint
npm audit --production

# Step 2: Build Web (quick test)
echo ""
echo "🌐 STEP 2: WEB BUILD (TEST)..."
npm run web -- --offline &
PID=$!
sleep 5
kill $PID 2>/dev/null || true
echo "✓ Web build OK"

# Step 3: Build iOS
echo ""
echo "🍎 STEP 3: iOS BUILD..."
eas build --platform ios

# Step 4: Build Android
echo ""
echo "🤖 STEP 4: Android BUILD..."
eas build --platform android

# Step 5: Summary
echo ""
echo "✅ BUILDS COMPLETE!"
echo ""
echo "📋 NEXT STEPS:"
echo "1. Check iOS build: https://expo.dev/builds"
echo "2. Check Android build: https://expo.dev/builds"
echo "3. Upload to App Store Connect (iOS)"
echo "4. Upload to Google Play Console (Android)"
echo "5. Fill store listings (screenshots, descriptions)"
echo "6. Submit for review"
echo ""
echo "Review times:"
echo "  iOS: 24-48 hours"
echo "  Android: 4-24 hours"
EOF

chmod +x build_and_deploy.sh
```

### 6.2 Run the Complete Workflow

```bash
# ⏳ TOTAL TIME: ~45 minutes (mostly waiting for builds)

# Option 1: Run all at once
./build_and_deploy.sh

# Option 2: Run step by step
# ✅ 1. Verify setup
npm install
npm run lint

# ✅ 2. Create legal docs
mkdir -p docs
# (commands from Section 3.1)

# ✅ 3. Setup EAS
expo login
eas init

# ✅ 4. Build iOS
echo "Starting iOS build (10-15 min)..."
eas build --platform ios

# ✅ 5. Build Android
echo "Starting Android build (15-20 min)..."
eas build --platform android

# ✅ 6. Check build status
echo "Visit: https://expo.dev/builds"

# ✅ 7. Download & upload to app stores
```

---

## SECTION 7: APP STORE SUBMISSION CHECKLIST

```bash
# Create a checklist file
cat > SUBMISSION_CHECKLIST.md << 'EOF'
# App Store Submission Checklist

## Pre-Submission
- [ ] Code audit passed (npm run lint)
- [ ] No security vulnerabilities (npm audit)
- [ ] All content verified (data audit)
- [ ] App tested on iOS simulator (no crashes)
- [ ] App tested on Android emulator (no crashes)
- [ ] Fonts render correctly (Nastaliq for Urdu)
- [ ] RTL layout works (Urdu mode)
- [ ] Dark/Light themes work
- [ ] Persistence works (close & reopen app)
- [ ] All chapters accessible
- [ ] Navigation buttons work
- [ ] Table of contents works

## Legal & Documentation
- [ ] Privacy policy created (docs/PRIVACY.md)
- [ ] Terms of service created (docs/TERMS.md)
- [ ] Changelog created (docs/CHANGELOG.md)
- [ ] Privacy policy accessible from app
- [ ] Privacy policy URL in app.json
- [ ] Terms URL in app.json

## Apple App Store (iOS)
- [ ] Apple Developer account created
- [ ] App Store Connect app created
- [ ] Bundle ID matches app.json (com.umrahcompanion.app)
- [ ] iOS build completed (IPA)
- [ ] IPA uploaded to App Store Connect
- [ ] Screenshots created & uploaded (1242×2208)
- [ ] App name filled: "Umrah Companion"
- [ ] Description filled (500 chars)
- [ ] Keywords filled
- [ ] Category selected: Reference
- [ ] Age rating: 4+
- [ ] Privacy policy URL added
- [ ] Support email added
- [ ] Build selected
- [ ] Submitted for review

## Google Play Store (Android)
- [ ] Google Play Developer account created ($25 fee paid)
- [ ] Google Play Console app created
- [ ] Android build completed (AAB)
- [ ] AAB uploaded to Play Console
- [ ] Screenshots created & uploaded (1080×1920)
- [ ] Feature graphic created & uploaded (1024×500)
- [ ] App name: "Umrah Companion"
- [ ] Short description: 80 chars max
- [ ] Full description filled (4000 chars)
- [ ] Category: Books & Reference
- [ ] Content rating questionnaire filled
- [ ] Privacy policy URL added
- [ ] Support email added
- [ ] Data safety form filled
- [ ] Submitted for review

## Post-Submission Monitoring
- [ ] Monitor iOS review status (https://appstoreconnect.apple.com)
- [ ] Monitor Android review status (https://play.google.com/console)
- [ ] Watch for rejection reasons
- [ ] Monitor reviews after launch
- [ ] Respond to user feedback
- [ ] Plan v1.0.1 patches if needed
EOF

cat SUBMISSION_CHECKLIST.md
```

---

## SECTION 8: TROUBLESHOOTING COMMON ISSUES

### Issue 1: Build Fails

```bash
# Check build logs
eas build:view  # View all builds and their status

# Common fixes:
# 1. Clear cache
expo prebuild --clean
npm install --force

# 2. Check node version (need 18+)
node --version

# 3. Check expo version
expo --version
npm update -g eas-cli

# 4. Check app.json syntax
node -e "console.log(JSON.parse(require('fs').readFileSync('app.json')))" 

# 5. Re-run build
eas build --platform ios --no-cache
```

### Issue 2: Fonts Not Rendering

```bash
# Verify fonts are copied
ls -la assets/fonts/NotoNastaliq*.ttf
ls -la assets/fonts/NotoNaskh*.ttf

# Check app.json font plugin
grep -A 10 "expo-font" app.json

# Rebuild
expo prebuild --clean
npm install
eas build --platform ios --no-cache
```

### Issue 3: RTL Layout Broken

```bash
# Check RTL styling in components
grep -r "flexDirection.*row-reverse" app components

# Verify isUrdu logic
grep -r "isUrdu =" app

# Test locally first
npm run web
# Check Urdu mode manually in browser
```

### Issue 4: App Store Rejection

```bash
# Common reasons:
# 1. Privacy policy missing → Add to app & app.json
# 2. Misleading description → Ensure accurate
# 3. Crash on launch → Test on real device
# 4. Not following guidelines → Review App Store Review Guidelines

# For iOS rejection details:
# Check email from Apple → Address issues → Resubmit

# For Android rejection details:
# Go to: Play Console → [App Name] → Reviews → See rejection details
```

---

## SECTION 9: VERSION CONTROL & TAGGING

```bash
# ✅ Commit all changes
git add -A
git status  # Review what's being committed
git commit -m "v1.0.0: Production-ready builds for iOS and Android

- Complete Umrah guide with 4 chapters
- Bilingual English/Urdu with full RTL support
- Nastaliq typography for authentic Urdu
- Dark/Light themes with customizable font sizing
- Persistent state management
- Legal documents (privacy, terms)
- iOS build ready
- Android build ready

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

# ✅ Create version tag
git tag -a v1.0.0 -m "Release v1.0.0 - Initial production release"

# ✅ Push to remote
git push origin main
git push origin v1.0.0

# ✅ Verify
git tag -l
git log --oneline | head -5
```

---

## SECTION 10: MONITORING & POST-LAUNCH

### 10.1 Monitor Build Status

```bash
# Check build status
eas build:view

# Watch for approvals
# iOS: Check https://appstoreconnect.apple.com
# Android: Check https://play.google.com/console

# Subscribe to notifications (set up email alerts in both stores)
```

### 10.2 Post-Launch Monitoring

```bash
# Watch reviews
cat << 'EOF'
📊 WHAT TO MONITOR:

Daily (First week):
  - iOS App Store reviews (https://appstoreconnect.apple.com)
  - Android Play Store reviews (https://play.google.com/console)
  - Rating trends
  - Crash reports

Weekly:
  - Total downloads
  - Retention metrics
  - User feedback
  - Update requests

Actions:
  - Respond to reviews professionally
  - Fix critical bugs within 24 hours
  - Plan v1.0.1 patch for non-critical issues
  - Gather feature requests for v1.1
EOF
```

### 10.3 Prepare v1.0.1 Patch

```bash
# If bugs found after launch:

# Fix bug
# (Edit code)

# Bump version
# Update app.json: "version": "1.0.1"
# Update eas.json: "buildNumber": "2"

# Commit
git commit -am "v1.0.1: Bug fixes"
git tag -a v1.0.1 -m "Release v1.0.1"
git push origin main v1.0.1

# Rebuild & submit
eas build --platform ios
eas build --platform android

# Upload to stores with release notes
```

---

## QUICK COMMAND REFERENCE

```bash
# LOGIN
expo login

# PROJECT SETUP
eas init
eas credentials

# BUILD
eas build --platform ios              # iOS only
eas build --platform android          # Android only
eas build --platform ios --local      # Build locally (requires Xcode)

# TESTING
npm run ios                            # Test on iOS simulator
npm run android                        # Test on Android emulator
npm run web                            # Test on web

# MONITORING
eas build:view                         # View all builds
eas build:view --interactive           # Interactive build viewer

# VERSION CONTROL
git commit -m "..."                    # Commit changes
git tag -a v1.0.0 -m "Release v1.0.0" # Tag release
git push origin main                   # Push to remote
git push origin --tags                 # Push all tags

# AUDIT
npm run lint                           # Code quality
npm audit                              # Security vulnerabilities
npm audit --fix                        # Auto-fix vulnerabilities
```

---

## 📅 EXPECTED TIMELINE

```
Week 1: Building & Testing
├─ Day 1-2: Setup & audit (2-3 hours)
├─ Day 3-4: Build iOS & Android (1-2 hours waiting)
├─ Day 5: Test on simulators/emulators (2 hours)
└─ Day 6-7: Create legal docs & screenshots (4-6 hours)

Week 2: App Store Submission
├─ Day 1-2: iOS submission (2 hours)
├─ Day 2-3: Android submission (2 hours)
├─ Day 4-5: Wait for reviews (iOS: 24-48h, Android: 4-24h)
└─ Day 6-7: Address any rejections if needed (1-2 hours)

Week 3: Launch & Monitoring
├─ Day 1-2: Apps approved → release to stores
├─ Day 3-7: Monitor reviews & fix critical bugs
└─ Day 8+: Plan v1.1 features
```

---

**Total effort: ~20-30 hours (mostly waiting for builds & review)**

**Status: 🟢 READY TO START BUILDING**

Next: Execute Section 1 (Prerequisites), then Section 4 (Build Pipeline)
