import React, { useState } from 'react';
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
  umrah_overview: require('../assets/images/guide_diagram.png'),
};

// finished illustrations, drawn by scripts/diagrams/*.py, one per language and theme
const ILLUSTRATIONS = {
  ihram_garment: {
    ratio: 1050 / 900,
    label: { en: 'Ihram for men and women', ur: 'مردوں اور خواتین کا احرام' },
    en: { light: require('../assets/images/diagrams/ihram-en-light.png'), dark: require('../assets/images/diagrams/ihram-en-dark.png') },
    ur: { light: require('../assets/images/diagrams/ihram-ur-light.png'), dark: require('../assets/images/diagrams/ihram-ur-dark.png') },
  },
  tawaf_direction: {
    ratio: 1050 / 1130,
    label: { en: 'The Kaaba and its parts, with the direction of Tawaf', ur: 'کعبہ کے حصے اور طواف کی سمت' },
    en: { light: require('../assets/images/diagrams/kaaba-en-light.png'), dark: require('../assets/images/diagrams/kaaba-en-dark.png') },
    ur: { light: require('../assets/images/diagrams/kaaba-ur-light.png'), dark: require('../assets/images/diagrams/kaaba-ur-dark.png') },
  },
  safa_marwa: {
    ratio: 1050 / 840,
    label: { en: "Sa'i: seven walks from Safa to Marwah", ur: 'سعی: صفا سے مروہ تک سات چکر' },
    en: { light: require('../assets/images/diagrams/sai-en-light.png'), dark: require('../assets/images/diagrams/sai-en-dark.png') },
    ur: { light: require('../assets/images/diagrams/sai-ur-light.png'), dark: require('../assets/images/diagrams/sai-ur-dark.png') },
  },
};

const LABELS = {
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
  // width of the card, so illustrations get an exact height instead of aspectRatio
  const [artWidth, setArtWidth] = useState(0);
  const stroke = theme.text;
  const L = LABELS[diagramId];
  const lc = lang === 'ur' ? 'ur' : 'en';
  const source = IMAGE_MAP[diagramId];

  const art = ILLUSTRATIONS[diagramId];
  if (art !== undefined)
  {
    const picture = art[lc][mode === 'dark' ? 'dark' : 'light'];
    return (
      <View
        style={[styles.artCard, { borderColor: theme.border, backgroundColor: theme.card }]}
        onLayout={(e) => setArtWidth(e.nativeEvent.layout.width)}>
        <Image
          source={picture}
          style={{ width: artWidth, height: artWidth / art.ratio }}
          resizeMode="contain"
          accessibilityRole="image"
          accessibilityLabel={art.label[lc]}
        />
      </View>
    );
  }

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
  artCard: {
    borderWidth: 1,
    borderRadius: 14,
    marginVertical: 12,
    overflow: 'hidden',
  },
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
