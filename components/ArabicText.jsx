import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ArabicText({ children, color = '#3F2C1A', textScale = 1 }) {
  return (
    <View style={styles.card}>
      <View style={styles.decorRow}>
        <View style={[styles.decorLine, { backgroundColor: color }]} />
        <Text style={[styles.decorStar, { color }]}>✦</Text>
        <View style={[styles.decorLine, { backgroundColor: color }]} />
      </View>

      <Text
        style={[
          styles.text,
          {
            color,
            fontSize: 20 * textScale,
            lineHeight: 36 * textScale,
          },
        ]}
        selectable>
        {children}
      </Text>

      <View style={styles.decorRow}>
        <View style={[styles.decorLine, { backgroundColor: color }]} />
        <Text style={[styles.decorStar, { color }]}>✦</Text>
        <View style={[styles.decorLine, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 14,
    paddingHorizontal: 8,
  },
  decorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    opacity: 0.35,
    marginVertical: 4,
  },
  decorLine: {
    flex: 1,
    height: 1,
  },
  decorStar: {
    fontSize: 8,
  },
  text: {
    fontFamily: 'NotoNaskhBold',
    textAlign: 'center',
    writingDirection: 'rtl',
    paddingHorizontal: 4,
  },
});
