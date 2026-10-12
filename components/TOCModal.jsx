import React from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { urduLineHeight } from '../constants/nastaliq';

export default function TOCModal({ visible, onClose, chapters, currentChapterId, onSelectChapter }) {
  const { theme, lang } = useAppTheme();
  const isUrdu = lang === 'ur';

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.bg, borderTopColor: theme.border }]}>
          <View style={[styles.header, { borderBottomColor: theme.border, flexDirection: isUrdu ? 'row-reverse' : 'row' }]}>
            <Text
              style={[
                styles.title,
                {
                  color: theme.text,
                  fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Bold',
                  lineHeight: isUrdu ? urduLineHeight(18) : undefined,
                },
              ]}>
              {isUrdu ? 'فہرست' : 'Contents'}
            </Text>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={12}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel={isUrdu ? 'بند کریں' : 'Close contents'}>
              <Ionicons name="close" size={22} color={theme.muted} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
            {chapters.map((ch, i) => {
              const isActive = ch.id === currentChapterId;
              return (
                <TouchableOpacity
                  key={ch.id}
                  style={[
                    styles.row,
                    { borderBottomColor: theme.border, flexDirection: isUrdu ? 'row-reverse' : 'row' },
                    isActive && { backgroundColor: theme.card },
                  ]}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel={ch.title}
                  accessibilityHint={ch.description}
                  accessibilityState={{ selected: isActive }}
                  onPress={() => {
                    onSelectChapter(ch.id);
                    onClose();
                  }}>
                  <View
                    style={[
                      styles.badge,
                      { backgroundColor: isActive ? theme.accent : theme.card, borderColor: isActive ? theme.accent : theme.border },
                    ]}>
                    <Text
                      maxFontSizeMultiplier={1.3}
                      style={[
                        styles.badgeText,
                        { color: isActive ? '#FFF4E6' : theme.muted, fontFamily: 'Poppins-Bold' },
                      ]}>
                      {i + 1}
                    </Text>
                  </View>
                  <View style={styles.rowContent}>
                    <Text
                      style={[
                        styles.chapterTitle,
                        {
                          color: isActive ? theme.accent : theme.text,
                          fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Bold',
                          lineHeight: isUrdu ? urduLineHeight(15) : undefined,
                          textAlign: isUrdu ? 'right' : 'left',
                        },
                      ]}>
                      {ch.title}
                    </Text>
                    <Text
                      style={[
                        styles.chapterDesc,
                        {
                          color: theme.muted,
                          fontFamily: isUrdu ? 'NastaliqBold' : 'Poppins-Regular',
                          lineHeight: isUrdu ? urduLineHeight(12) : undefined,
                          textAlign: isUrdu ? 'right' : 'left',
                        },
                      ]}>
                      {ch.description}
                    </Text>
                  </View>
                  {isActive ? (
                    <View style={[styles.activeDot, { backgroundColor: theme.accent }]} />
                  ) : (
                    <Ionicons
                      name={isUrdu ? 'chevron-back' : 'chevron-forward'}
                      size={16}
                      color={theme.border}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
            <View style={{ height: 16 }} />
          </ScrollView>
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
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: StyleSheet.hairlineWidth,
    maxHeight: '78%',
    paddingBottom: Platform.OS === 'ios' ? 36 : 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: 18,
  },
  closeBtn: {
    padding: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 14,
  },
  badge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    flexShrink: 0,
  },
  badgeText: {
    fontSize: 13,
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  chapterTitle: {
    fontSize: 15,
  },
  chapterDesc: {
    fontSize: 12,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
  },
});
