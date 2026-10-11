import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function ArabicTranslation({ children, lang, color, textScale = 1 }) {
  const isUrdu = lang === 'ur';
  const fontFamily = isUrdu ? 'NastaliqRegular' : 'Poppins-Regular';
  return (
    <Text
      style={[
        styles.text,
        {
          color,
          fontFamily,
          textAlign: isUrdu ? 'right' : 'center',
          writingDirection: isUrdu ? 'rtl' : 'ltr',
          fontStyle: isUrdu ? 'normal' : 'italic',
          fontSize: (isUrdu ? 18 : 13) * textScale,
          lineHeight: (isUrdu ? 44 : 22) * textScale,
        },
      ]}
      selectable>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 14,
  },
});
