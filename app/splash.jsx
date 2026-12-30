import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const RING = width * 0.52;
const KAABA = RING * 0.82;

export default function SplashRoute() {
  const router = useRouter();

  // Five independent Animated values for staggered reveal
  const bismillahOpacity = useState(() => new Animated.Value(0))[0];
  const ringScale = useState(() => new Animated.Value(0.82))[0];
  const ringOpacity = useState(() => new Animated.Value(0))[0];
  const titleOpacity = useState(() => new Animated.Value(0))[0];
  const tagOpacity = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    Animated.sequence([
      // 1. Bismillah fades in
      Animated.timing(bismillahOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      // 2. Kaaba ring scales up + fades in
      Animated.parallel([
        Animated.timing(ringOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(ringScale, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]),
      // 3. Title
      Animated.timing(titleOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      // 4. Tagline
      Animated.timing(tagOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();

    const t = setTimeout(() => router.replace('/home'), 1500);
    return () => clearTimeout(t);
    // `router` is a module-level singleton and the Animated values come from
    // refs, so every dependency here is stable: the effect still runs once.
  }, [bismillahOpacity, ringOpacity, ringScale, router, tagOpacity, titleOpacity]);

  return (
    // tap anywhere to skip straight to the guide
    <Pressable style={styles.bg} onPress={() => router.replace('/home')} accessibilityLabel="Open the guide">
      <StatusBar barStyle="dark-content" backgroundColor="#F3E9DA" />

      {/* Bismillah */}
      <Animated.View style={[styles.bismillahWrap, { opacity: bismillahOpacity }]}>
        <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
      </Animated.View>

      {/* Kaaba in ring */}
      <Animated.View
        style={[
          styles.ringOuter,
          { opacity: ringOpacity, transform: [{ scale: ringScale }] },
        ]}>
        {/* Decorative ring layers */}
        <View style={styles.ringDeco1} />
        <View style={styles.ringDeco2} />
        <Image
          source={require('../assets/images/kaaba.png')}
          style={styles.kaaba}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Title block */}
      <Animated.View style={[styles.titleBlock, { opacity: titleOpacity }]}>
        <Text style={styles.title}>UMRAH COMPANION</Text>
        <View style={styles.dividerRow}>
          <View style={styles.divLine} />
          <Text style={styles.diamondChar}>◆</Text>
          <View style={styles.divLine} />
        </View>
        <Text style={styles.subtitle}>قدم بقدم • Step by Step</Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.View style={[styles.tagWrap, { opacity: tagOpacity }]}>
        <Text style={styles.tag}>Read  ·  Learn  ·  Perform</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#F3E9DA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  bismillahWrap: {
    position: 'absolute',
    top: 64,
    alignSelf: 'center',
  },
  bismillah: {
    fontFamily: 'NotoNaskhBold',
    fontSize: 18,
    color: '#8E6A1E',
    textAlign: 'center',
    letterSpacing: 0.5,
    opacity: 0.85,
  },
  ringOuter: {
    width: RING,
    height: RING,
    borderRadius: RING / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 36,
  },
  ringDeco1: {
    position: 'absolute',
    width: RING,
    height: RING,
    borderRadius: RING / 2,
    borderWidth: 1.5,
    borderColor: '#B8913A',
    opacity: 0.8,
  },
  ringDeco2: {
    position: 'absolute',
    width: RING - 14,
    height: RING - 14,
    borderRadius: (RING - 14) / 2,
    borderWidth: 0.5,
    borderColor: '#B8913A',
    opacity: 0.5,
  },
  kaaba: {
    width: KAABA,
    height: KAABA,
  },
  titleBlock: {
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 26,
    color: '#7A5A12',
    letterSpacing: 4,
    textAlign: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '70%',
  },
  divLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#B8913A',
    opacity: 0.5,
  },
  diamondChar: {
    fontSize: 8,
    color: '#B8913A',
    opacity: 0.7,
  },
  subtitle: {
    fontFamily: 'NotoNaskh',
    fontSize: 15,
    color: '#6B5232',
    textAlign: 'center',
    opacity: 0.85,
  },
  tagWrap: {
    position: 'absolute',
    bottom: 56,
    alignSelf: 'center',
  },
  tag: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    color: '#8A7050',
    letterSpacing: 2,
    textAlign: 'center',
  },
});
