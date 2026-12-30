# Known Issues

## 1. Urdu body text renders badly on native (Android confirmed, iOS seen earlier)

Status: FIX COMMITTED 2026-10-12 (8762f63), awaiting check on a new Android build.
Actual cause: the reader's direction:'rtl' wrapper flipped layout on native;
fontWeight on the bold heading font; bold Nastaliq cut breaking داڑھی.
Originally logged 2026-10-11.
Seen on: Android emulator (Pixel_8, API 36), preview build 7e9ec60c. Web renders correctly.
Screen: reader, chapter 1 page 1 (احرام کی تیاری), dark theme.

Symptoms:
- Line edges are uneven. Urdu should sit flush against the right edge, but some
  lines start indented ("صاف کریں…", "کریں؛ ورنہ…") while others touch the margin.
- "داڑھی" breaks apart into "داڑ   ھی" with a gap. The source string in
  data/urdu.js is clean (ڑ U+0691 + ھ U+06BE, no ZWNJ/space), so this is a
  font shaping / renderer problem, not a data typo.
- "صحیح" in "نماز صحیح" floats above the baseline.
- Same symptoms appeared earlier on the iOS simulator, so not Android-only.

Already ruled out:
- textAlign: 'justify' (none in codebase).
- Bad source text for داڑھی.

Target look (from web build, 2026-10-11): headings bold Nastaliq, body text
slightly smaller than headings, lines flush to the right edge.

Root causes found (2026-10-11, code read, not yet fixed):
- components/SectionHeading.jsx sets fontWeight: '700' together with
  fontFamily 'NastaliqBold'. On Android (and often iOS), a custom font plus
  fontWeight makes RN look for a bold variant of that family, find none, and
  fall back to the system font. That is why native headings show a thin
  Naskh-style font instead of bold Nastaliq. Web ignores this, so it looks right.
  Fix: remove fontWeight from the Urdu heading; the font file is already bold.
- components/BodyText.jsx uses 'NastaliqBold' for body too, at 19px with
  lineHeight 46 (2.4x). Heading is 22px. Needs: body slightly smaller and
  tighter line height so it matches web; decide whether body stays
  NastaliqBold (as web shows) or moves to NastaliqRegular.
- ALIGNMENT (Android): Urdu body and headings render flush LEFT, ragged
  right, the opposite of web. Heading accent bar + text also sit on the left.
  No I18nManager/forceRTL in code. Likely the known RN Android behaviour where
  textAlign 'right' maps to ALIGN_OPPOSITE of the paragraph direction, which
  for an RTL Urdu paragraph is left. writingDirection is iOS-only, so it does
  nothing on Android. Fix to try: on Android use textAlign 'auto' (or 'left')
  for Urdu, keep 'right' on iOS/web; then recheck the heading row-reverse.
- "داڑھی" also breaks on web, so the ڑھ gap is the bundled
  NotoNastaliqUrdu font file itself. Try a newer NotoNastaliqUrdu
  (e.g. @expo-google-fonts/noto-nastaliq-urdu) and recheck.

Leads to check when fixing:
- Paragraph Text style in app/reader.jsx: textAlign / writingDirection combo.
  On Android, 'right'/'left' and RTL start/end semantics can flip; try
  textAlign 'right' + writingDirection 'rtl' explicitly, and
  textBreakStrategy="simple" on Android.
- Compare NotoNastaliqUrdu vs NotoNaskhArabic for body text on native. Nastaliq
  shaping on Android/iOS RN is known to be weak for ڑھ / ے ligatures and the
  vertical stacking that pushes words like صحیح off the baseline.
- lineHeight vs fontSize ratio for Nastaliq.
- includeFontPadding: false on Android.

## 2. iOS not testable on this Mac

Xcode is not installed and the disk has ~5 GB free (needs ~40 GB).
iOS changes are only verified via JS bundle export until space is freed.

## 3. Content needing scholar review

- Chapter 2, last page: Urdu and English diverge on the makrooh-time guidance.
- Chapter 2, page 3 (English): Arabic dua inline in a prose paragraph,
  renders in the Latin font.

## 4. Dependency advisories (logged 2026-12-31)

`npm audit --omit=dev` lists 44 advisories. Nearly all are in Expo's build
tooling (CLI, config plugins, xmldom, Windows-only cross-spawn) and never ship
in the app. Two reach the bundle: query-string and decode-uri-component via
@react-navigation, both client-side denial of service on malformed URLs, with
no data exposure. The real fix is an Expo SDK upgrade; do it before a store launch.

## Content source (31 Dec 2026)
- All guide text now follows Nadeem Shafi's booklet word for word (`content/source_urdu.md`). English is a faithful translation of it.
- The scan we have ends mid-sentence on page 15 (نفلی طواف). Page 16 onwards is missing; the last sentence is closed with "۔" for now.
