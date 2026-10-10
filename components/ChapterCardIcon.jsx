import React from 'react';
import { Image } from 'react-native';

export default function ChapterCardIcon({ name, size = 56, color = '#8B1A1A' }) {
  const iconMap = {
    ihram: require('../assets/images/ihram.png'),
    tawaf: require('../assets/images/tawaf.png'),
    sai: require("../assets/images/sa'i png.png"),
    halq: require('../assets/images/scisor.png'),
  };

  const source = iconMap[name];
  if (!source) return null;

  const iconSize = name === 'sai' ? size * 1.18 : name === 'ihram' ? size * 1.15 : size;

  switch (name) {
    case 'ihram':
    case 'tawaf':
    case 'sai':
    case 'halq':
      return (
        <Image
          source={source}
          style={{
            width: iconSize,
            height: iconSize,
            tintColor: color,
          }}
          resizeMode="contain"
        />
      );
    default:
      return null;
  }
}
