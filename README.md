# Umrah Companion

A step by step Umrah guide in Urdu and English. Ihram, Tawaf, Sa'i and Halq, with the duas in Arabic and their meaning. It works offline, so it keeps going in Makkah when the signal drops.

## Get the app

**Android**
[Download the APK](https://github.com/awaisn21/umrah-companion/releases/latest/download/Umrah-Companion-Android.apk). Open it on your phone and allow "install unknown apps" when asked.

**iPhone, or any phone**
Open the web app in Safari, tap the Share button, then **Add to Home Screen**. It gets its own icon, opens full screen and works offline after the first visit.

Web app: **[umrah-companion-gray.vercel.app](https://umrah-companion-gray.vercel.app)**

All builds are on the [Releases page](https://github.com/awaisn21/umrah-companion/releases).

## For developers

```bash
npm install
npx expo start          # dev server
npm run build:web       # installable web app into dist/
```

- **Web app:** `scripts/build-web.mjs` exports the Expo web build and adds the manifest, home screen icons and an offline service worker. `vercel.json` deploys it.
- **Release builds:** run **Release builds** in the Actions tab, or push a `v*` tag. GitHub builds an Android `.apk` and an unsigned iPhone `.ipa` and attaches both to a release.
- **Known issues:** see [KNOWN_ISSUES.md](KNOWN_ISSUES.md).

The religious content is still waiting for a scholar's review. Please report any mistake you spot by opening an issue.
