import React from 'react';
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { urduLineHeight } from '../constants/nastaliq';

export default function ReaderSettingsSheet({ visible, onClose }) {
  const { theme, mode, toggleMode, textScale, setTextScale, lang } = useAppTheme();
  const isUrdu = lang === 'ur';
  const minScale = isUrdu ? 0.9 : 0.8;
  // An 11px uppercase label with letter spacing is unreadable in Nastaliq — the
  // transform does nothing and the spacing breaks the letter joins.
  const labelStyle = isUrdu
    ? { fontFamily: 'NastaliqBold', fontSize: 15, lineHeight: urduLineHeight(15), letterSpacing: 0, textTransform: 'none', textAlign: 'right' }
    : { fontFamily: 'Poppins-Medium', textAlign: 'left' };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.bg, borderTopColor: theme.border }]}>
          <View style={[styles.handle, { backgroundColor: theme.border }]} />

          {/* Theme */}
          <Text
            style={[
              styles.sectionLabel,
              { color: theme.muted },
              labelStyle,
            ]}>
            {isUrdu ? 'تھیم' : 'Theme'}
          </Text>
          <View style={[styles.themeRow, { flexDirection: isUrdu ? 'row-reverse' : 'row' }]}>
            <TouchableOpacity
              style={[
                styles.themeOption,
                {
                  borderColor: mode === 'light' ? theme.accent : theme.border,
                  backgroundColor: mode === 'light' ? '#FFF4E6' : 'transparent',
                },
              ]}
                activeOpacity={0.75}
              accessibilityRole="radio"
              accessibilityState={{ selected: mode === 'light' }}
              accessibilityLabel={isUrdu ? 'روشن تھیم' : 'Light theme'}
              onPress={() => mode !== 'light' && toggleMode()}>
              <Ionicons
                name="sunny-outline"
                size={20}
                color={mode === 'light' ? theme.accent : theme.muted}
              />
              <Text
                style={[
                  styles.themeOptionText,
                  {
                    color: mode === 'light' ? theme.text : theme.muted,
                    fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
                    fontSize: isUrdu ? 16 : 14,
                    lineHeight: isUrdu ? urduLineHeight(16) : 18,
                  },
                ]}>
                {isUrdu ? 'روشن' : 'Light'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.themeOption,
                {
                  borderColor: mode === 'dark' ? theme.accent : theme.border,
                  backgroundColor: mode === 'dark' ? '#3A3A3A' : 'transparent',
                },
              ]}
              activeOpacity={0.75}
              accessibilityRole="radio"
              accessibilityState={{ selected: mode === 'dark' }}
              accessibilityLabel={isUrdu ? 'تاریک تھیم' : 'Dark theme'}
              onPress={() => mode !== 'dark' && toggleMode()}>
              <Ionicons
                name="moon-outline"
                size={20}
                color={mode === 'dark' ? theme.accent : theme.muted}
              />
              <Text
                style={[
                  styles.themeOptionText,
                  {
                    color: mode === 'dark' ? theme.text : theme.muted,
                    fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Medium',
                    fontSize: isUrdu ? 16 : 14,
                    lineHeight: isUrdu ? urduLineHeight(16) : 18,
                  },
                ]}>
                {isUrdu ? 'تاریک' : 'Dark'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {/* Font size */}
          <View style={[styles.fontSizeHeader, { flexDirection: isUrdu ? 'row-reverse' : 'row' }]}>
            <Text
              style={[
                styles.sectionLabel,
                { color: theme.muted, marginBottom: 0 },
                labelStyle,
              ]}>
              {isUrdu ? 'حروف کا سائز' : 'Text size'}
            </Text>
            <View style={styles.fontSizeIcons}>
              <Text style={[styles.fontIconSmall, { color: theme.muted, fontFamily: 'Poppins-Regular' }]}>
                A
              </Text>
              <Text style={[styles.fontIconLarge, { color: theme.text, fontFamily: 'Poppins-Bold' }]}>
                A
              </Text>
            </View>
          </View>

          <Slider
            accessibilityRole="adjustable"
            accessibilityLabel={isUrdu ? 'حروف کا سائز' : 'Text size'}
            style={styles.slider}
            minimumValue={minScale}
            maximumValue={1.6}
            step={0.05}
            value={textScale}
            minimumTrackTintColor={theme.accent}
            maximumTrackTintColor={theme.border}
            thumbTintColor={theme.accent}
            onValueChange={setTextScale}
          />

          <Text
            style={[
              styles.sample,
              {
                color: theme.text,
                fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
                fontSize: (isUrdu ? 18 : 13) * textScale,
                lineHeight: isUrdu ? urduLineHeight(18 * textScale) : 22 * textScale,
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}>
            {isUrdu
              ? 'احرام پہننے کے بعد تلبیہ پڑھیں'
              : 'After wearing Ihram, recite Talbiyah with love.'}
          </Text>

          <TouchableOpacity
            style={[styles.doneBtn, { backgroundColor: theme.accent }]}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={isUrdu ? 'ٹھیک ہے' : 'Done'}
            onPress={onClose}>
            <Text
              style={[
                styles.doneBtnText,
                {
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Bold',
                  fontSize: isUrdu ? 18 : 16,
                  lineHeight: isUrdu ? urduLineHeight(18) : 20,
                },
              ]}>
              {isUrdu ? 'ٹھیک ہے' : 'Done'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 44 : 28,
    paddingTop: 12,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  themeOptionText: {
    fontSize: 14,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginBottom: 20,
  },
  fontSizeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  fontSizeIcons: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  fontIconSmall: {
    fontSize: 14,
  },
  fontIconLarge: {
    fontSize: 22,
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 14,
  },
  sample: {
    textAlign: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 24,
    overflow: 'hidden',
  },
  doneBtn: {
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  doneBtnText: {
    fontSize: 16,
    color: '#3F2C1A',
  },
});
