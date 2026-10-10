import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function Divider({ color }) {
  return (
    <View style={styles.row}>
      <View style={[styles.diamond, { borderColor: color }]} />
      <View style={[styles.line, { backgroundColor: color }]} />
      <View style={[styles.star, { borderColor: color }]} />
      <View style={[styles.line, { backgroundColor: color }]} />
      <View style={[styles.diamond, { borderColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 18,
    gap: 8,
  },
  line: {
    height: 2,
    flex: 1,
    maxWidth: 80,
    opacity: 0.6,
    borderRadius: 1,
  },
  diamond: {
    width: 8,
    height: 8,
    borderWidth: 2,
    transform: [{ rotate: '45deg' }],
    opacity: 0.85,
  },
  star: {
    width: 10,
    height: 10,
    borderRadius: 2,
    borderWidth: 2,
    opacity: 0.85,
  },
});
