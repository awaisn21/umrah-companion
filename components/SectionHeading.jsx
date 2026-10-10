import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeading({ children, lang, color, accent, textScale = 1 }) {
  const isUrdu = lang === 'ur';
  const fontFamily = isUrdu ? 'NastaliqBold' : 'Poppins-Bold';
  const align = isUrdu ? 'right' : 'left';
  const fontSize = (isUrdu ? 22 : 16) * textScale;
  const lineHeight = (isUrdu ? 38 : 20) * textScale;

  return (
    <View style={[styles.wrap, isUrdu ? styles.wrapRtl : styles.wrapLtr]}>
      <View style={[styles.accent, { backgroundColor: accent }]} />
      <Text
        style={[
          styles.text,
          {
            color,
            fontFamily,
            textAlign: align,
            writingDirection: isUrdu ? 'rtl' : 'ltr',
            fontSize,
            lineHeight,
          },
        ]}
        selectable>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 8,
    gap: 10,
  },
  wrapLtr: {
    flexDirection: 'row',
  },
  wrapRtl: {
    flexDirection: 'row-reverse',
  },
  accent: {
    width: 3,
    borderRadius: 2,
    alignSelf: 'stretch',
    minHeight: 20,
  },
  text: {
    flex: 1,
    fontWeight: '700',
  },
});
