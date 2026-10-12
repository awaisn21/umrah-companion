#!/bin/bash
# downloads the newest EAS android build and installs it on the Pixel_8 emulator.
# starts the emulator first if it is not already running.

SDK="$HOME/Library/Android/sdk"
ADB="$SDK/platform-tools/adb"
APK="$HOME/Downloads/umrah-new.apk"

running=$("$ADB" devices | grep -c "emulator-")
if [ "$running" = "0" ]
then
    echo "Starting emulator..."
    nohup "$SDK/emulator/emulator" @Pixel_8 > /tmp/umrah-emulator.log 2>&1 &
fi

echo "Waiting for emulator to finish booting..."
"$ADB" wait-for-device
until [ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ]
do
    sleep 2
done

echo "Finding newest Android build..."
URL=$(eas build:list --platform android --limit 1 --json --non-interactive \
    | grep -o '"applicationArchiveUrl": *"[^"]*"' | head -1 | cut -d'"' -f4)
if [ -z "$URL" ]
then
    echo "No finished build found. Run: eas build --platform android --profile preview"
    exit 1
fi

echo "Downloading APK..."
curl -L -o "$APK" "$URL"

echo "Installing..."
"$ADB" install -r "$APK"
echo "Done. Open Umrah Companion in the emulator."
