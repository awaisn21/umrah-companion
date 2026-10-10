# Content Status & Finalization Notes

**Last Updated:** 2026-07-20

---

## ⚠️ CONTENT FREEZE STATUS

### NOT YET FINALIZED

The following content requires review and updates:

#### Data Files (data/english.js & data/urdu.js)
- [ ] Verify all Islamic content against reference PDF
- [ ] Update any incorrect translations in Urdu
- [ ] Cross-check Arabic dua text for accuracy
- [ ] Verify diagram labels match original sources
- [ ] Update list items if reference material changed
- [ ] Proofread all English descriptions

#### UI Text & Labels
- [ ] Review all hardcoded strings in components
- [ ] Check button labels ("Next", "Previous", etc.)
- [ ] Verify section headings match content structure
- [ ] Review error messages and notifications

#### Legal Documents (docs/)
- [ ] Update PRIVACY.md with actual contact email
- [ ] Personalize TERMS.md with your details
- [ ] Review CHANGELOG.md for accuracy
- [ ] Add your website URLs where needed

#### App Configuration (app.json)
- [ ] Update app description
- [ ] Add your support email/website
- [ ] Review bundle identifiers
- [ ] Verify all metadata is accurate

---

## HOW TO UPDATE CONTENT

### Before Launch (Must Do)
1. **Content Review Phase**
   - [ ] Have an Islamic scholar review all content
   - [ ] Verify translations are accurate
   - [ ] Check all dua text against original sources
   - [ ] Proofread all English text

2. **Legal Review Phase**
   - [ ] Have a lawyer review privacy policy & terms
   - [ ] Add your actual contact information
   - [ ] Update website URLs
   - [ ] Ensure compliance with app store policies

3. **UI Text Review Phase**
   - [ ] Have a native speaker review Urdu text
   - [ ] Check for typos and formatting
   - [ ] Ensure consistency across app
   - [ ] Test all text in both themes (dark/light)

### Workflow to Update Content

#### To Update Data (Arabic, Urdu, English)
```bash
# 1. Edit the data files
vim data/english.js
vim data/urdu.js

# 2. Verify syntax
node -e "require('./data/english.js'); console.log('✓ English data OK')"
node -e "require('./data/urdu.js'); console.log('✓ Urdu data OK')"

# 3. Test in app
npm run ios  # or npm run android

# 4. Commit changes
git add data/
git commit -m "Update content: [describe what changed]"
```

#### To Update UI Text
```bash
# 1. Find and edit the text in components
grep -r "Text to find" app components

# 2. Edit the file
vim app/reader.jsx  # (or whichever file)

# 3. Test in app
npm run ios  # Restart dev server to see changes

# 4. Commit
git add app/
git commit -m "Update UI text: [describe change]"
```

#### To Update Legal Documents
```bash
# 1. Edit docs
vim docs/PRIVACY.md
vim docs/TERMS.md

# 2. No testing needed (just text)

# 3. Commit
git add docs/
git commit -m "Update legal: [describe change]"
```

---

## CONTENT FINALIZATION CHECKLIST

### Before Submitting to App Stores

- [ ] All Arabic text verified by Islamic scholar
- [ ] All Urdu translations reviewed by native speaker
- [ ] All English text proofread
- [ ] Privacy policy reviewed by lawyer
- [ ] Terms of service reviewed by lawyer
- [ ] Contact email/website added to legal docs
- [ ] App description updated in app.json
- [ ] All UI text checked for typos
- [ ] All section headings match content
- [ ] Changelog updated
- [ ] App tested thoroughly in both languages
- [ ] All fonts render correctly

---

## PLACEHOLDER CONTENT

The following are placeholders that MUST be updated:

| Location | Current Value | Replace With |
|----------|---------------|--------------|
| docs/PRIVACY.md | awaisnadeem548@gmail.com | Your actual email |
| docs/TERMS.md | awaisnadeem548@gmail.com | Your actual email |
| app.json | Pending | Your website URL |
| app.json | description | Full app description |

---

## VERSION TRACKING

Track content changes across versions:

```
v1.0.0 (Initial Launch)
├─ Arabic text: ✓ Verified
├─ Urdu translations: ✓ Verified
├─ English content: ✓ Reviewed
└─ Legal: ✓ Basic templates created

v1.0.1 (First Patch - if needed)
├─ Content updates from user feedback
├─ Bug fixes
└─ Minor text corrections

v1.1 (Next Major)
├─ Additional chapters (optional)
├─ More detailed guidance
└─ Enhanced examples
```

---

## CONTENT GUIDELINES

### Islamic Content Standards
- Use authentic sources (Quran, Sunnah, reputable scholars)
- Avoid personal opinions or interpretations
- Include multiple scholarly viewpoints when applicable
- Always cite sources if possible
- Have content reviewed by qualified scholars

### Urdu Translation Standards
- Use Nastaliq typography (already done)
- Maintain formal/respectful tone
- Avoid colloquialisms
- Match English meaning, not word-for-word
- Use proper Islamic terminology

### English Content Standards
- Clear, simple language
- Avoid jargon
- Use proper Islamic terms (with translations)
- Include examples and practical guidance
- Organized logically

---

## REVIEW PROCESS BEFORE LAUNCH

```
Content → Scholar Review → Edits → Proofread → Final Check → App Store
    ↓          ↓              ↓         ↓           ↓            ↓
  WRITE      VERIFY        UPDATE    POLISH      TEST         SUBMIT
 (Current)   (Required)     (2-3d)    (1d)       (1d)         (Ready)
```

---

## NOTES FOR FUTURE UPDATES

- Save all feedback from users
- Track which sections get most views
- Monitor app store reviews for content issues
- Plan major revisions quarterly
- Keep reference materials organized
- Maintain a change log for each version

---

**This file is a reminder that content finalization is a separate phase from code launch.**

**Status: CONTENT NOT FINALIZED — Update before submitting to app stores**
