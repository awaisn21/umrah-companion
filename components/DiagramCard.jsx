import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { urduLineHeight } from '../constants/nastaliq';

function Label({ children, color, small, lang }) {
  const fontFamily =
    lang === 'ur' ? 'NastaliqBold' : small ? 'Poppins-Regular' : 'Poppins-Medium';
  const textAlign = lang === 'ur' ? 'right' : 'center';
  const lineHeight = lang === 'ur' ? urduLineHeight(small ? 11 : 12) : undefined;
  return (
    <Text style={[styles.label, small && styles.labelSmall, { color, fontFamily, textAlign, lineHeight }]}>{children}</Text>
  );
}

const IMAGE_MAP = {
  ihram_garment: require('../assets/images/ihram.png'),
  tawaf_direction: require('../assets/images/tawaf.png'),
  safa_marwa: require("../assets/images/sa'i png.png"),
  umrah_overview: require('../assets/images/guide_diagram.png'),
};

const LABELS = {
  ihram_garment: {
    en: { upper: "Upper sheet (Ridā')", lower: 'Lower wrap (Izār)' },
    ur: { upper: 'اوپر کا کپڑا (ردا)', lower: 'نیچے کا لِفاف (ازار)' },
  },
  tawaf_direction: {
    en: {
      hajar: 'Ḥajar al-Aswad',
      rukn: 'Rukn Yamānī',
      hatim: 'Ḥatīm',
      maqam: 'Maqām Ibrāhīm',
      ccw: 'Walk counter‑clockwise — Kaaba on your left',
    },
    ur: {
      hajar: 'حجر اسود',
      rukn: 'رکن یمانی',
      hatim: 'حطیم',
      maqam: 'مقام ابراہیم',
      ccw: 'گھڑی کی مخالف سمت میں چلیں — کعبہ بائیں طرف رہے',
    },
  },
  safa_marwa: {
    en: {
      safa: 'Ṣafā',
      marwa: 'Marwah',
      run: 'Men: quick pace between green markers',
    },
    ur: {
      safa: 'صفا',
      marwa: 'مروہ',
      run: 'مرد: سبز نشانوں کے درمیان تیز چال',
    },
  },
  umrah_overview: {
    en: {
      title: 'Umrah — overview',
      steps: ['Ihram', 'Talbiyah', 'Enter Haram', 'First sight of Kaaba', 'Tawaf (7)', 'Maqam Ibrahim', 'Zamzam', "Sa'i (7)", 'Halq/Qasr', 'Complete ✓'],
    },
    ur: {
      title: 'عمرہ کے مراحل',
      steps: ['احرام', 'تلبیہ', 'حرم میں داخلہ', 'کعبہ کی پہلی نظر', 'طواف (۷ چکر)', 'مقام ابراہیم', 'زمزم', 'سعی (۷ دور)', 'حلق یا قصر', 'عمرہ مکمل ✓'],
    },
  },
};

export default function DiagramCard({ diagramId, lang, theme }) {
  const { mode } = useAppTheme();
  const stroke = theme.text;
  const L = LABELS[diagramId];
  const lc = lang === 'ur' ? 'ur' : 'en';
  const source = IMAGE_MAP[diagramId];

  return (
    <View style={[styles.card, { borderColor: theme.border, backgroundColor: theme.card }]}>
      {source ? (
        <Image
          source={source}
          // The diagrams are dark line art on a transparent background, which
          // all but disappears on the dark card. Tint them to the body colour
          // in dark mode; light mode keeps the artwork exactly as drawn.
          key={mode}
          style={[styles.image, mode === 'dark' && { tintColor: theme.text }]}
          resizeMode="contain"
        />
      ) : null}
      {diagramId === 'ihram_garment' && (
        <>
          <Label color={stroke} lang={lang}>
            {L[lc].upper}
          </Label>
          <Label color={stroke} small lang={lang}>
            {L[lc].lower}
          </Label>
        </>
      )}
      {diagramId === 'tawaf_direction' && (
        <>
          <Label color={stroke} small lang={lang}>
            {L[lc].ccw}
          </Label>
          <View style={styles.tawafLegend}>
            <Label color={stroke} small lang={lang}>
              {lc === 'en' ? `${L[lc].hajar} — bottom right` : `${L[lc].hajar} — نچلا دائیں`}
            </Label>
            <Label color={stroke} small lang={lang}>
              {lc === 'en' ? `${L[lc].rukn} — bottom left` : `${L[lc].rukn} — نچلا بائیں`}
            </Label>
            <Label color={stroke} small lang={lang}>
              {lc === 'en' ? `${L[lc].hatim} — top (curve)` : `${L[lc].hatim} — اوپر (کمان)`}
            </Label>
            <Label color={stroke} small lang={lang}>
              {lc === 'en' ? `${L[lc].maqam} — outside circuit` : `${L[lc].maqam} — طواف سے باہر`}
            </Label>
          </View>
        </>
      )}
      {diagramId === 'safa_marwa' && (
        <>
          <View style={styles.rowLegend}>
            <Label color={stroke} lang={lang}>
              {L[lc].safa}
            </Label>
            <Label color={stroke} lang={lang}>
              {L[lc].marwa}
            </Label>
          </View>
          <Label color={stroke} small lang={lang}>
            {L[lc].run}
          </Label>
        </>
      )}
      {diagramId === 'umrah_overview' && (
        <>
          <Label color={stroke} lang={lang}>
            {L[lc].title}
          </Label>
          <View style={styles.overviewLabels}>
            {L[lc].steps.map((s, i) => (
              <Text
                key={`${i}-${s}`}
                style={[
                  styles.overviewStep,
                  {
                    color: stroke,
                    fontFamily: lang === 'ur' ? 'NastaliqRegular' : 'Poppins-Medium',
                    lineHeight: lang === 'ur' ? urduLineHeight(12) : 20,
                    textAlign: lang === 'ur' ? 'right' : 'left',
                    writingDirection: lang === 'ur' ? 'rtl' : 'ltr',
                  },
                ]}>
                {s}
              </Text>
            ))}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginVertical: 12,
  },
  image: {
    width: '100%',
    height: 150,
    marginBottom: 8,
  },
  label: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'Poppins-Medium',
  },
  labelSmall: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    opacity: 0.9,
  },
  tawafLegend: {
    marginTop: 8,
    gap: 2,
  },
  rowLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 6,
  },
  overview: {
    marginTop: 8,
  },
  overviewLabels: {
    flex: 1,
    paddingTop: 2,
  },
  overviewStep: {
    fontFamily: 'Poppins-Medium',
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 10,
  },
});
