import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function ChapterHeading({ children, lang, color, textScale = 1 }) {
  const fontFamily = lang === 'ur' ? 'NastaliqBold' : 'Poppins-Bold';
  return (
    <Text
      style={[
        styles.text,
        {
          color,
          fontFamily,
          fontSize: (lang === 'ur' ? 28 : 20) * textScale,
          lineHeight: (lang === 'ur' ? 48 : 26) * textScale,
          textAlign: lang === 'ur' ? 'right' : 'center',
          writingDirection: lang === 'ur' ? 'rtl' : 'ltr',
        },
      ]}
      selectable>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
});
