import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';

// no gradient library in the project, so the fade is a stack of thin bands
// that get more opaque toward the bottom edge
const BANDS = 14;
const BAND_HEIGHT = 4;

export default function ScrollFade({ visible, color, arrowColor })
{
    if (visible === false)
    {
        return null;
    }

    const bands = [];
    let step = 0;
    while (step < BANDS)
    {
        const progress = (step + 1) / BANDS;
        // ease in so the top of the fade is barely there
        const strength = Math.pow(progress, 1.8);
        bands.push(
            <View
                key={step}
                style={{ height: BAND_HEIGHT, backgroundColor: color, opacity: strength }}
            />,
        );
        step = step + 1;
    }

    return (
        <View pointerEvents="none" style={styles.wrap}>
            {bands}
            {/* clean strip so the arrow never sits on top of letters */}
            <View style={[styles.strip, { backgroundColor: color }]} />
            {/* faint hint that the page keeps going */}
            <Ionicons name="chevron-down" size={18} color={arrowColor} style={styles.arrow} />
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
    },
    strip: {
        height: 22,
    },
    arrow: {
        position: 'absolute',
        bottom: 2,
        alignSelf: 'center',
        opacity: 0.5,
    },
});
