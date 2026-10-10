#!/bin/bash

# Umrah Companion - Terminal Startup Script
# Usage: bash start_terminal.sh
# Or: ./start_terminal.sh (if you chmod +x it first)

set -e

PROJECT_DIR="/Users/awaisnadeem/UmrahCompanionExpo/UmrahCompanionExpo"
cd "$PROJECT_DIR"

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║         🕌 UMRAH COMPANION - TERMINAL STARTUP                  ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if we're in the right directory
if [ ! -f "app.json" ]; then
    echo "❌ ERROR: app.json not found!"
    echo "Make sure you're in the UmrahCompanion project directory"
    exit 1
fi

echo "📍 Project: $PROJECT_DIR"
echo ""

# Show menu
echo "┌─ QUICK START MENU ────────────────────────────────────────────┐"
echo "│                                                                │"
echo "│  1) Setup & Verify (Run on Day 1)                             │"
echo "│     └─ Checks prerequisites, installs deps, runs audit        │"
echo "│                                                                │"
echo "│  2) Run Code Audit Only                                       │"
echo "│     └─ Lint, security check, data verification               │"
echo "│                                                                │"
echo "│  3) Setup EAS & Authenticate (Run on Day 2)                   │"
echo "│     └─ Login to Expo, initialize EAS                         │"
echo "│                                                                │"
echo "│  4) Build iOS & Android (Run on Day 3)                        │"
echo "│     └─ Start cloud builds (takes 30-45 min)                  │"
echo "│                                                                │"
echo "│  5) Test Locally (Optional)                                   │"
echo "│     └─ Run on iOS simulator or Android emulator              │"
echo "│                                                                │"
echo "│  6) Show Current Status                                       │"
echo "│     └─ Check if all files are ready                          │"
echo "│                                                                │"
echo "│  7) Open Documentation                                        │"
echo "│     └─ View workflow docs                                     │"
echo "│                                                                │"
echo "│  8) Exit                                                      │"
echo "│                                                                │"
echo "└─────────────────────────────────────────────────────────────────┘"
echo ""

# Function to show status
show_status() {
    echo ""
    echo "📊 CURRENT PROJECT STATUS:"
    echo ""

    echo "✓ Locations:"
    echo "  Project: $PROJECT_DIR"
    echo "  App file: $(test -f app.json && echo '✓ Found' || echo '❌ Missing')"
    echo "  Data files: $(test -f data/english.js && echo '✓ Found' || echo '❌ Missing')"
    echo "  Fonts: $(test -f assets/fonts/NotoNastaliqUrdu-Regular.ttf && echo '✓ Found' || echo '❌ Missing')"
    echo ""

    echo "✓ Node version: $(node --version 2>/dev/null || echo 'Not installed')"
    echo "✓ NPM version: $(npm --version 2>/dev/null || echo 'Not installed')"
    echo "✓ Expo CLI: $(expo --version 2>/dev/null || echo 'Not installed')"
    echo "✓ Git: $(git --version 2>/dev/null | head -1)"
    echo ""

    echo "📋 Documentation:"
    test -f START_HERE.md && echo "  ✓ START_HERE.md"
    test -f TERMINAL_WORKFLOW.md && echo "  ✓ TERMINAL_WORKFLOW.md"
    test -f COMMAND_REFERENCE.md && echo "  ✓ COMMAND_REFERENCE.md"
    test -f CONTENT_STATUS.md && echo "  ✓ CONTENT_STATUS.md"
    echo ""
}

# Main menu loop
while true; do
    read -p "Select option (1-8): " choice

    case $choice in
        1)
            echo ""
            echo "🔧 RUNNING SETUP & VERIFY..."
            echo ""
            npm install
            npm run lint
            node -e "require('./data/english.js'); console.log('✓ English data OK')"
            node -e "require('./data/urdu.js'); console.log('✓ Urdu data OK')"
            echo ""
            echo "✅ Setup complete! Ready for next phase."
            ;;
        2)
            echo ""
            echo "📊 RUNNING CODE AUDIT..."
            echo ""
            npm run lint
            npm audit
            node -e "require('./data/english.js'); require('./data/urdu.js'); console.log('✓ All data valid')"
            echo ""
            echo "✅ Audit complete!"
            ;;
        3)
            echo ""
            echo "🔐 AUTHENTICATING WITH EXPO..."
            echo ""
            echo "1. Logging in..."
            expo login
            echo ""
            echo "2. Initializing EAS..."
            eas init
            echo ""
            echo "✅ EAS setup complete!"
            ;;
        4)
            echo ""
            echo "🏗️  BUILDING iOS & ANDROID..."
            echo ""
            echo "⏳ Starting iOS build (takes 10-15 minutes)..."
            eas build --platform ios &
            IOS_PID=$!

            echo "⏳ Starting Android build (takes 15-20 minutes)..."
            eas build --platform android &
            ANDROID_PID=$!

            wait $IOS_PID $ANDROID_PID
            echo ""
            echo "✅ Both builds complete!"
            echo "📝 Check https://expo.dev/builds for download links"
            ;;
        5)
            echo ""
            echo "📱 SELECT PLATFORM TO TEST:"
            echo "  1) iOS Simulator"
            echo "  2) Android Emulator"
            read -p "Select (1-2): " platform
            case $platform in
                1)
                    echo "🍎 Launching iOS Simulator..."
                    npm run ios
                    ;;
                2)
                    echo "🤖 Launching Android Emulator..."
                    npm run android
                    ;;
                *)
                    echo "Invalid selection"
                    ;;
            esac
            ;;
        6)
            show_status
            ;;
        7)
            echo ""
            echo "📖 AVAILABLE DOCUMENTATION:"
            echo ""
            echo "1) START_HERE.md - Begin here (overview & quick start)"
            echo "2) TERMINAL_WORKFLOW.md - Detailed explanations"
            echo "3) COMMAND_REFERENCE.md - Copy-paste commands"
            echo "4) CONTENT_STATUS.md - Content finalization notes"
            echo ""
            read -p "Open which file? (1-4): " doc
            case $doc in
                1) less START_HERE.md ;;
                2) less TERMINAL_WORKFLOW.md ;;
                3) less COMMAND_REFERENCE.md ;;
                4) less CONTENT_STATUS.md ;;
                *) echo "Invalid selection" ;;
            esac
            ;;
        8)
            echo ""
            echo "👋 Goodbye! Remember:"
            echo "   - Update content before launch (see CONTENT_STATUS.md)"
            echo "   - Follow COMMAND_REFERENCE.md for submission"
            echo "   - Save build URLs from https://expo.dev/builds"
            echo ""
            exit 0
            ;;
        *)
            echo "❌ Invalid option. Please select 1-8."
            ;;
    esac

    echo ""
    read -p "Press Enter to continue..."
    echo ""
done
