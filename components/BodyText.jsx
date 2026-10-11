import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function BodyText({ children, lang, color, italic = false, center = false, textScale = 1 }) {
  const fontFamily = lang === 'ur' ? 'NastaliqRegular' : 'Poppins-Regular';
  const align = center ? 'center' : lang === 'ur' ? 'right' : 'left';
  const baseSize = lang === 'ur' ? 19 : 13;
  const baseLineHeight = lang === 'ur' ? 46 : 22;
  return (
    <Text
      style={[
        styles.text,
        {
          color,
          fontFamily,
          textAlign: align,
          fontStyle: italic ? 'italic' : 'normal',
          writingDirection: lang === 'ur' ? 'rtl' : 'ltr',
          fontSize: baseSize * textScale,
          lineHeight: baseLineHeight * textScale,
        },
      ]}
      selectable>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 10,
  },
});
