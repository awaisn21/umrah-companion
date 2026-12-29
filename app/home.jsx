import ChapterCardIcon from '../components/ChapterCardIcon';
import InstallHint from '../components/InstallHint';
import { useAppTheme } from '../context/ThemeContext';
import { chapters as chaptersEn } from '../data/english';
import { chapters as chaptersUr } from '../data/urdu';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';
import { urduLineHeight } from '../constants/nastaliq';

const UI = {
  en: {
    subtitle: 'Your complete step-by-step guide',
    continueLabel: 'Continue Reading',
    readIn: 'Read guide in:',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    openChapter: (title) => `Open chapter: ${title}`,
  },
  ur: {
    subtitle: 'آپ کی مکمل قدم بہ قدم رہنمائی',
    continueLabel: 'پڑھنا جاری رکھیں',
    readIn: 'گائیڈ کی زبان:',
    toLight: 'روشن تھیم پر جائیں',
    toDark: 'تاریک تھیم پر جائیں',
    openChapter: (title) => `باب کھولیں: ${title}`,
  },
};

export default function HomeScreen() {
  const router = useRouter();
  const { mode, theme, toggleMode, lang, setLang, lastRead } = useAppTheme();

  const isUrdu = lang === 'ur';
  const t = isUrdu ? UI.ur : UI.en;
  const list = useMemo(() => (isUrdu ? chaptersUr : chaptersEn), [isUrdu]);

  const lastReadChapter = useMemo(() => {
    if (!lastRead) return null;
    return list.find((ch) => ch.id === lastRead.chapterId) ?? null;
  }, [lastRead, list]);

  const openReader = (chapterId, pageIndex = 0) => {
    router.push({
      pathname: '/reader',
      params: { chapter: String(chapterId), page: String(pageIndex) },
    });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerTextCol}>
            <Text style={[styles.appTitle, { color: theme.text }]}>
              Umrah Companion
            </Text>
            <Text
              style={[
                styles.appSub,
                {
                  color: theme.muted,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
                  lineHeight: isUrdu ? urduLineHeight(13) : undefined,
                },
              ]}>
              {t.subtitle}
            </Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={[styles.iconBtn, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={toggleMode}
              accessibilityRole="button"
              accessibilityLabel={mode === 'dark' ? t.toLight : t.toDark}>
              <Ionicons
                name={mode === 'dark' ? 'sunny-outline' : 'moon-outline'}
                size={20}
                color={theme.text}
              />
            </TouchableOpacity>
            <Image
              source={require('../assets/images/kaaba.png')}
              style={styles.headerKaaba}
              resizeMode="contain"
            />
          </View>
        </View>

        <InstallHint lang={lang} theme={theme} />

        {/* Continue Reading */}
        {lastReadChapter && (
          <TouchableOpacity
            style={[
              styles.continueCard,
              { backgroundColor: theme.card, borderColor: theme.accent },
              isUrdu && styles.continueCardRtl,
            ]}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={`${t.continueLabel}: ${lastReadChapter.title}`}
            onPress={() => openReader(lastRead.chapterId, lastRead.pageIndex)}>
            <View style={[styles.continueAccent, { backgroundColor: theme.accent }]} />
            <View style={styles.continueContent}>
              <Text
                style={[
                  styles.continueLabel,
                  { color: theme.accent },
                  isUrdu
                    ? {
                        fontFamily: 'NastaliqBold',
                        fontSize: 14,
                        lineHeight: urduLineHeight(14),
                        letterSpacing: 0,
                        textTransform: 'none',
                        textAlign: 'right',
                      }
                    : { fontFamily: 'Poppins-Medium' },
                ]}>
                {t.continueLabel}
              </Text>
              <Text
                style={[
                  styles.continueTitle,
                  {
                    color: theme.text,
                    fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Bold',
                    fontSize: isUrdu ? 18 : 15,
                    lineHeight: isUrdu ? urduLineHeight(18) : 20,
                    textAlign: isUrdu ? 'right' : 'left',
                  },
                ]}>
                {lastReadChapter.title}
              </Text>
            </View>
            <Ionicons name={isUrdu ? 'chevron-back' : 'chevron-forward'} size={20} color={theme.muted} />
          </TouchableOpacity>
        )}

        {/* Language selector */}
        <Text
          style={[
            styles.selectorLabel,
            {
              color: theme.text,
              fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
              lineHeight: isUrdu ? urduLineHeight(14) : undefined,
              textAlign: isUrdu ? 'right' : 'left',
            },
          ]}>
          {t.readIn}
        </Text>
        <View style={styles.langRow}>
          <TouchableOpacity
            style={[
              styles.langPill,
              {
                marginRight: 12,
                backgroundColor: lang === 'en' ? colors.accent : 'transparent',
                borderColor: lang === 'en' ? colors.accent : theme.border,
              },
            ]}
            activeOpacity={0.75}
            accessibilityRole="radio"
            accessibilityState={{ selected: lang === 'en' }}
            accessibilityLabel="English"
            onPress={() => setLang('en')}>
            <Text
              style={[
                styles.langPillText,
                { color: lang === 'en' ? colors.darkText : theme.muted, fontFamily: 'Poppins-Medium' },
              ]}>
              English
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.langPill,
              {
                backgroundColor: isUrdu ? colors.accent : 'transparent',
                borderColor: isUrdu ? colors.accent : theme.border,
              },
            ]}
            activeOpacity={0.75}
            accessibilityRole="radio"
            accessibilityState={{ selected: isUrdu }}
            accessibilityLabel="Urdu"
            onPress={() => setLang('ur')}>
            <Text
              style={[
                styles.langPillText,
                { color: isUrdu ? colors.darkText : theme.muted, fontFamily: 'NastaliqBold' },
              ]}>
              اردو
            </Text>
          </TouchableOpacity>
        </View>

        {/* Chapter grid */}
        <View style={styles.grid}>
          {list.map((ch) => (
            <TouchableOpacity
              key={ch.id}
              style={[
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.text },
              ]}
              activeOpacity={0.82}
              accessibilityRole="button"
              accessibilityLabel={t.openChapter(ch.title)}
              accessibilityHint={ch.description}
              onPress={() => openReader(ch.id)}>
              <ChapterCardIcon name={ch.icon} size={52} color={mode === 'dark' ? theme.accent : colors.chapterColor} />
              <Text
                style={[
                  styles.cardTitle,
                  {
                    color: mode === 'dark' ? theme.accent : colors.chapterColor,
                    fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Bold',
                    lineHeight: isUrdu ? urduLineHeight(15) : undefined,
                  },
                ]}>
                {ch.title}
              </Text>
              <Text
                style={[
                  styles.cardDesc,
                  {
                    color: theme.text,
                    fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
                    lineHeight: isUrdu ? urduLineHeight(11) : 16,
                    textAlign: isUrdu ? 'right' : 'center',
                  },
                ]}>
                {ch.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text
          style={[
            styles.footer,
            {
              color: theme.muted,
              fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
              fontStyle: isUrdu ? 'normal' : 'italic',
              lineHeight: isUrdu ? urduLineHeight(12) : undefined,
            },
          ]}>
          {isUrdu ? 'اللہ آپ کا عمرہ قبول فرمائے' : 'May Allah accept your Umrah'}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  headerTextCol: {
    flex: 1,
    paddingRight: 12,
  },
  appTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
  },
  appSub: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    marginTop: 4,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  headerKaaba: {
    width: 40,
    height: 40,
    marginTop: 4,
  },
  continueCardRtl: {
    flexDirection: 'row-reverse',
  },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    marginTop: 16,
    marginBottom: 4,
  },
  continueAccent: {
    width: 4,
    alignSelf: 'stretch',
  },
  continueContent: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 14,
    gap: 2,
  },
  continueLabel: {
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  continueTitle: {
    fontSize: 15,
  },
  selectorLabel: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    marginTop: 24,
    marginBottom: 10,
  },
  langRow: {
    flexDirection: 'row',
    marginBottom: 22,
  },
  langPill: {
    flex: 1,
    minHeight: 44,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langPillText: {
    fontSize: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
  },
  cardDesc: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 16,
    opacity: 0.9,
  },
  footer: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 28,
  },
});
