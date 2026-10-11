import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toUrduDigits(value) {
  return String(value).replace(/\d/g, (digit) => URDU_DIGITS[Number(digit)]);
}

export default function ListItems({ items, lang, color, accent, textScale = 1, startAt = 1 }) {
  const align = lang === 'ur' ? 'right' : 'left';
  const fontFamily = lang === 'ur' ? 'NastaliqRegular' : 'Poppins-Regular';
  const numberSuffix = lang === 'ur' ? '۔' : '.';
  return (
    <View
      style={[
        styles.wrap,
        lang === 'ur' ? { paddingLeft: 4, paddingRight: 16 } : { paddingLeft: 16, paddingRight: 4 },
      ]}>
      {items.map((item, idx) => {
        const num = startAt + idx;
        return (
        <View
          key={idx}
          style={[styles.row, { flexDirection: lang === 'ur' ? 'row-reverse' : 'row' }]}>
          <Text style={[styles.num, { color: accent, fontFamily }, lang === 'ur' ? { marginLeft: 8 } : { marginRight: 8 }]}>
            {lang === 'ur' ? toUrduDigits(num) : num}
            {numberSuffix}
          </Text>
          <Text
            style={[
              styles.text,
              {
                color,
                fontFamily,
                textAlign: align,
                writingDirection: lang === 'ur' ? 'rtl' : 'ltr',
                fontSize: (lang === 'ur' ? 19 : 13) * textScale,
                lineHeight: (lang === 'ur' ? 46 : 22) * textScale,
              },
            ]}>
            {item}
          </Text>
        </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 6,
    marginBottom: 12,
  },
  row: {
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  num: {
    minWidth: 22,
    fontSize: 13,
    lineHeight: 22,
  },
  text: {
    flex: 1,
    fontSize: 13,
    lineHeight: 22,
  },
});
