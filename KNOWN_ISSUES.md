# Known Issues

## 1. Urdu body text renders badly on native (Android confirmed, iOS seen earlier)

Status: open, deferred (logged 2026-10-11)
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
