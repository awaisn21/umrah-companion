import { useAppTheme } from '../context/ThemeContext';
import { urduLineHeight } from '../constants/nastaliq';
import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  const { theme, lang } = useAppTheme();
  const isUrdu = lang === 'ur';
  const fontFamily = isUrdu ? 'NastaliqBold' : 'Poppins-Bold';

  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={[styles.container, { backgroundColor: theme.bg }]}>
        <Text
          style={[
            styles.title,
            { color: theme.text, fontFamily, lineHeight: isUrdu ? urduLineHeight(18) : 26 },
          ]}>
          {isUrdu ? 'یہ صفحہ موجود نہیں' : 'This screen does not exist.'}
        </Text>
        <Link href="/home" replace style={styles.link}>
          <Text
            style={[
              styles.linkText,
              { color: theme.accent, fontFamily, lineHeight: isUrdu ? urduLineHeight(15) : 22 },
            ]}>
            {isUrdu ? 'ہوم پر جائیں' : 'Go to home screen'}
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 18,
    textAlign: 'center',
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontSize: 15,
    textAlign: 'center',
  },
});
