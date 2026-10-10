import ArabicText from '../components/ArabicText';
import ArabicTranslation from '../components/ArabicTranslation';
import BodyText from '../components/BodyText';
import ChapterHeading from '../components/ChapterHeading';
import DiagramCard from '../components/DiagramCard';
import Divider from '../components/Divider';
import ListItems from '../components/ListItems';
import ReaderSettingsSheet from '../components/ReaderSettingsSheet';
import SectionHeading from '../components/SectionHeading';
import TOCModal from '../components/TOCModal';
import { useAppTheme } from '../context/ThemeContext';
import { chapters as chaptersEn } from '../data/english';
import { chapters as chaptersUr } from '../data/urdu';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Image,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toUrduDigits(value) {
  return String(value).replace(/\d/g, (digit) => URDU_DIGITS[Number(digit)]);
}

function normalizePages(chapter, lang) {
  const cleanedPages = chapter.pages
    .filter((page) => page.type !== 'chapter_cover')
    .map((page) => {
      if (!Array.isArray(page.sections)) return page;
      return {
        ...page,
        sections: page.sections.filter(
          (section) => !(section.type === 'diagram' && section.diagramId === 'umrah_overview'),
        ),
      };
    })
    .filter((page) => !Array.isArray(page.sections) || page.sections.length > 0);

  return cleanedPages;
}

function renderSection(section, lang, theme, textScale) {
  const mutedTrans = theme.mutedTranslation ?? '#6B4C2A';

  switch (section.type) {
    case 'heading':
      return (
        <SectionHeading lang={lang} color={theme.text} accent={theme.accent} textScale={textScale}>
          {section.text}
        </SectionHeading>
      );
    case 'body':
      return (
        <BodyText lang={lang} color={theme.text} textScale={textScale}>
          {section.text}
        </BodyText>
      );
    case 'arabic':
      return (
        <View>
          <ArabicText color={theme.arabic} textScale={textScale}>{section.arabic}</ArabicText>
          {section.transliteration ? (
            <BodyText lang={lang} color={theme.muted} italic center textScale={textScale}>
              {section.transliteration}
            </BodyText>
          ) : null}
          {section.translation ? (
            <ArabicTranslation lang={lang} color={mutedTrans} textScale={textScale}>
              {section.translation}
            </ArabicTranslation>
          ) : null}
        </View>
      );
    case 'arabic_translation':
      return (
        <ArabicTranslation lang={lang} color={mutedTrans} textScale={textScale}>
          {section.text}
        </ArabicTranslation>
      );
    case 'list':
      return (
        <ListItems
          items={section.items}
          lang={lang}
          color={theme.text}
          accent={theme.accent}
          textScale={textScale}
          startAt={section.startAt ?? 1}
        />
      );
    case 'diagram':
      return <DiagramCard diagramId={section.diagramId} lang={lang} theme={theme} />;
    case 'divider':
      return <Divider color={theme.border} />;
    default:
      return null;
  }
}

export default function ReaderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { theme, lang, textScale, saveLastRead } = useAppTheme();

  const [showTOC, setShowTOC] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const chapterId = Number(params.chapter) || 1;
  const sourceChapters = useMemo(() => (lang === 'ur' ? chaptersUr : chaptersEn), [lang]);
  // An unknown chapter id (stale deep link, hand-edited URL) must fall back to
  // the first chapter *including* its index: a -1 index silently poisoned the
  // global page offset and made "next chapter" loop back on itself.
  const chapterIndex = useMemo(() => {
    const found = sourceChapters.findIndex((item) => item.id === chapterId);
    return found >= 0 ? found : 0;
  }, [chapterId, sourceChapters]);
  const chapter = sourceChapters[chapterIndex];
  const pages = useMemo(() => normalizePages(chapter, lang), [chapter, lang]);
  const [pageIndex, setPageIndex] = useState(0);
  const scrollRef = useRef(null);

  // Global page numbering across all chapters (novel-style)
  const allChapterPageCounts = useMemo(
    () => sourceChapters.map((ch) => normalizePages(ch, lang).length),
    [sourceChapters, lang],
  );
  const totalAllPages = useMemo(
    () => allChapterPageCounts.reduce((a, b) => a + b, 0),
    [allChapterPageCounts],
  );
  const globalOffset = useMemo(
    () => allChapterPageCounts.slice(0, chapterIndex).reduce((a, b) => a + b, 0),
    [allChapterPageCounts, chapterIndex],
  );
  const globalPageNum = globalOffset + pageIndex + 1;

  useEffect(() => {
    setPageIndex(0);
  }, [chapterId, lang]);

  // Restore page from params (for "Continue Reading")
  useEffect(() => {
    const requestedPage = Number(params.page);
    if (!isNaN(requestedPage)) {
      setPageIndex(Math.max(0, Math.min(pages.length - 1, requestedPage)));
    }
  }, [params.page, pages.length]);

  // Every page is a fresh page: start it at the top rather than inheriting the
  // previous page's scroll offset.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [chapter.id, pageIndex]);

  // Persist last read position
  useEffect(() => {
    saveLastRead(chapter.id, pageIndex);
  }, [chapter.id, pageIndex, saveLastRead]);

  const total = pages.length;
  const hasPrevChapter = chapterIndex > 0;
  const hasNextChapter = chapterIndex < sourceChapters.length - 1;
  const canGoPrev = pageIndex > 0 || hasPrevChapter;
  const canGoNext = pageIndex < total - 1 || hasNextChapter;

  const goPrev = () => {
    if (pageIndex > 0) {
      setPageIndex((i) => i - 1);
      return;
    }
    if (!hasPrevChapter) return;
    const prevChapter = sourceChapters[chapterIndex - 1];
    const prevPages = normalizePages(prevChapter, lang);
    router.replace({
      pathname: '/reader',
      params: { chapter: String(prevChapter.id), page: String(Math.max(0, prevPages.length - 1)) },
    });
  };

  const goNext = () => {
    if (pageIndex < total - 1) {
      setPageIndex((i) => i + 1);
      return;
    }
    if (!hasNextChapter) return;
    const nextChapter = sourceChapters[chapterIndex + 1];
    router.replace({
      pathname: '/reader',
      params: { chapter: String(nextChapter.id), page: '0' },
    });
  };

  const goToChapter = (id) => {
    if (id === chapter.id) {
      setPageIndex(0);
    } else {
      router.replace({ pathname: '/reader', params: { chapter: String(id), page: '0' } });
    }
  };

  // Swipe gesture — horizontal only, passes vertical scroll through to ScrollView
  const swipeRef = useRef({ goPrev: () => {}, goNext: () => {}, canGoPrev: false, canGoNext: false });
  swipeRef.current = { goPrev, goNext, canGoPrev, canGoNext, bookIsRtl: lang === 'ur' };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 2,
      onPanResponderRelease: (_, { dx, vx }) => {
        const handlers = swipeRef.current;
        const pulledRight = dx > 55 || vx > 0.4;
        const pulledLeft = dx < -55 || vx < -0.4;
        // urdu pages turn like an urdu book: pulling right moves forward
        const forward = handlers.bookIsRtl ? pulledRight : pulledLeft;
        const backward = handlers.bookIsRtl ? pulledLeft : pulledRight;
        if (backward && handlers.canGoPrev) handlers.goPrev();
        else if (forward && handlers.canGoNext) handlers.goNext();
      },
    }),
  ).current;

  const page = pages[pageIndex];
  const isUrdu = lang === 'ur';
  // The Urdu labels carry no arrow glyph on purpose: a neutral arrow inside an
  // RTL run gets reordered by the bidi algorithm and ends up pointing the wrong
  // way. Direction is already unambiguous from the mirrored button positions.
  const prevLabel = isUrdu ? 'پچھلا' : '← Previous';
  const nextLabel = isUrdu ? 'اگلا' : 'Next →';
  const prevA11y = isUrdu ? 'پچھلا صفحہ' : 'Previous page';
  const nextA11y = isUrdu ? 'اگلا صفحہ' : 'Next page';

  // Global progress bar (across all chapters)
  const progressPct = totalAllPages > 0 ? Math.min(100, (globalPageNum / totalAllPages) * 100) : 0;

  // Which of the (at most 8) progress dots represents the current page. Mapping
  // page -> dot guarantees exactly one lit dot; the old dot -> page mapping left
  // some pages with none.
  const dotCount = Math.min(total, 8);
  const activeDot =
    total <= 8 ? pageIndex : Math.round((pageIndex / Math.max(1, total - 1)) * (dotCount - 1));

  // Current section label: first heading on this page
  const currentSection = useMemo(() => {
    if (!page?.sections) return null;
    const h = page.sections.find((s) => s.type === 'heading');
    return h?.text ?? null;
  }, [page]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      {/* Top bar */}
      <View style={[styles.topBar, { borderBottomColor: theme.border, flexDirection: isUrdu ? 'row-reverse' : 'row' }]}>
        <TouchableOpacity
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
          style={styles.topBtn}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={isUrdu ? 'واپس' : 'Back to chapters'}>
          <Ionicons name={isUrdu ? 'arrow-forward' : 'arrow-back'} size={22} color={theme.text} />
        </TouchableOpacity>

        <View style={styles.topCenter}>
          <Text
            style={[
              styles.chapterTitle,
              {
                color: theme.accent,
                fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Bold',
                // Nastaliq ascenders need far more headroom than Latin.
                fontSize: isUrdu ? 17 : 16,
                lineHeight: isUrdu ? 30 : 20,
              },
            ]}
            maxFontSizeMultiplier={1.4}
            numberOfLines={1}>
            {chapter.title}
          </Text>
          {currentSection ? (
            <Text
              style={[
                styles.sectionLabel,
                {
                  color: theme.muted,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
                  fontSize: isUrdu ? 12 : 11,
                  lineHeight: isUrdu ? 22 : 14,
                },
              ]}
              maxFontSizeMultiplier={1.4}
              numberOfLines={1}>
              {currentSection}
            </Text>
          ) : null}
        </View>

        <View style={styles.topActions}>
          <TouchableOpacity
            onPress={() => setShowTOC(true)}
            style={styles.topBtn}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={isUrdu ? 'فہرست' : 'Table of contents'}>
            <Ionicons name="list-outline" size={22} color={theme.text} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowSettings(true)}
            style={styles.topBtn}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={isUrdu ? 'مطالعہ کی ترتیبات' : 'Reader settings'}>
            <Ionicons name="settings-outline" size={20} color={theme.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Global progress bar */}
      <View style={[styles.progressTrack, { backgroundColor: theme.border, flexDirection: isUrdu ? 'row-reverse' : 'row' }]}>
        <View
          style={[styles.progressFill, { backgroundColor: theme.accent, width: `${progressPct}%` }]}
        />
      </View>

      {/* Global page indicator */}
      <View style={[styles.pageIndicator, { flexDirection: isUrdu ? 'row-reverse' : 'row' }]}>
        <Text
          style={[
            styles.pageCount,
            {
              color: theme.muted,
              fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
              fontSize: isUrdu ? 13 : 11,
              lineHeight: isUrdu ? 24 : 14,
            },
          ]}
          maxFontSizeMultiplier={1.4}
          numberOfLines={1}>
          {isUrdu
            ? `صفحہ ${toUrduDigits(globalPageNum)} از ${toUrduDigits(totalAllPages)}`
            : `Page ${globalPageNum} of ${totalAllPages}`}
        </Text>
        <View style={styles.dotRow}>
          {Array.from({ length: Math.min(total, 8) }).map((_, i) => {
            const isActive = i === activeDot;
            return (
              <View
                key={i}
                style={[
                  styles.dot,
                  { backgroundColor: isActive ? theme.accent : theme.border },
                  isActive && styles.dotActive,
                ]}
              />
            );
          })}
        </View>
      </View>

      {/* Content with swipe gesture */}
      <View style={styles.contentArea} {...panResponder.panHandlers}>
        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.scrollInner}
          showsVerticalScrollIndicator={false}>
          <View style={isUrdu ? styles.rtlRoot : undefined}>
            {page?.type === 'image_page' ? (
              <View style={styles.imagePageWrap}>
                <Image source={page.image} style={styles.pdfPreviewImage} resizeMode="contain" />
              </View>
            ) : page?.type === 'chapter_cover' ? (
              <>
                <ChapterHeading lang={lang} color={theme.accent} textScale={textScale}>
                  {page.title}
                </ChapterHeading>
                {page.subtitle ? (
                  <BodyText lang={lang} color={theme.muted} center textScale={textScale}>
                    {page.subtitle}
                  </BodyText>
                ) : null}
              </>
            ) : (
              page?.sections?.map((s, i) => (
                <React.Fragment key={i}>{renderSection(s, lang, theme, textScale)}</React.Fragment>
              ))
            )}
          </View>
        </ScrollView>
      </View>

      {/* Bottom navigation */}
      <View style={[styles.bottomBar, { borderTopColor: theme.border, backgroundColor: theme.bg }]}>
        {isUrdu ? (
          <>
            <TouchableOpacity
              style={[styles.navBtn, !canGoNext && styles.navDisabled]}
              disabled={!canGoNext}
              accessibilityRole="button"
              accessibilityLabel={nextA11y}
              accessibilityState={{ disabled: !canGoNext }}
              onPress={goNext}>
              <Text
                style={[styles.navBtnText, {
                  color: canGoNext ? theme.text : theme.muted,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
                  fontSize: isUrdu ? 16 : 14,
                  lineHeight: isUrdu ? 30 : 18,
                  writingDirection: 'ltr',
                }]}
                maxFontSizeMultiplier={1.4}>
                {nextLabel}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.navBtn, !canGoPrev && styles.navDisabled]}
              disabled={!canGoPrev}
              accessibilityRole="button"
              accessibilityLabel={prevA11y}
              accessibilityState={{ disabled: !canGoPrev }}
              onPress={goPrev}>
              <Text
                style={[styles.navBtnText, {
                  color: canGoPrev ? theme.text : theme.muted,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
                  fontSize: isUrdu ? 16 : 14,
                  lineHeight: isUrdu ? 30 : 18,
                  writingDirection: 'ltr',
                }]}
                maxFontSizeMultiplier={1.4}>
                {prevLabel}
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.navBtn, !canGoPrev && styles.navDisabled]}
              disabled={!canGoPrev}
              accessibilityRole="button"
              accessibilityLabel={prevA11y}
              accessibilityState={{ disabled: !canGoPrev }}
              onPress={goPrev}>
              <Text
                style={[styles.navBtnText, {
                  color: canGoPrev ? theme.text : theme.muted,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
                  fontSize: isUrdu ? 16 : 14,
                  lineHeight: isUrdu ? 30 : 18,
                  writingDirection: 'ltr',
                }]}
                maxFontSizeMultiplier={1.4}>
                {prevLabel}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.navBtn, !canGoNext && styles.navDisabled]}
              disabled={!canGoNext}
              accessibilityRole="button"
              accessibilityLabel={nextA11y}
              accessibilityState={{ disabled: !canGoNext }}
              onPress={goNext}>
              <Text
                style={[styles.navBtnText, {
                  color: canGoNext ? theme.text : theme.muted,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
                  fontSize: isUrdu ? 16 : 14,
                  lineHeight: isUrdu ? 30 : 18,
                  writingDirection: 'ltr',
                }]}
                maxFontSizeMultiplier={1.4}>
                {nextLabel}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Modals */}
      <TOCModal
        visible={showTOC}
        onClose={() => setShowTOC(false)}
        chapters={sourceChapters}
        currentChapterId={chapter.id}
        onSelectChapter={goToChapter}
      />
      <ReaderSettingsSheet visible={showSettings} onClose={() => setShowSettings(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  topBtn: {
    padding: 8,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  chapterTitle: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 20,
  },
  sectionLabel: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 1,
    opacity: 0.75,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressTrack: {
    height: 2,
    width: '100%',
  },
  progressFill: {
    height: 2,
  },
  pageIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  pageCount: {
    fontSize: 11,
  },
  dotRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  dotActive: {
    width: 14,
    borderRadius: 3,
  },
  contentArea: {
    flex: 1,
  },
  scroll: { flex: 1 },
  scrollInner: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 28,
  },
  rtlRoot: {
    direction: 'rtl',
  },
  imagePageWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  pdfPreviewImage: {
    width: '100%',
    height: 460,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  navBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  navDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontSize: 14,
  },
});
