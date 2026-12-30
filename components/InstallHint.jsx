import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { urduLineHeight } from '../constants/nastaliq';

// web only: tells visitors how to put the guide on their home screen
const APK_URL = 'https://github.com/awaisn21/umrah-companion/releases/latest/download/Umrah-Companion-Android.apk';
const DISMISS_KEY = 'uc_install_hint_dismissed';

const COPY = {
    en: {
        title: 'Install Umrah Companion',
        ios: 'Tap the Share button, then "Add to Home Screen". It works offline after that.',
        android: 'Add it to your home screen. It works offline after that.',
        install: 'Install',
        apk: 'Android app (APK)',
        close: 'Hide install tip',
    },
    ur: {
        title: 'ایپ انسٹال کریں',
        ios: 'شیئر کا بٹن دبائیں، پھر "Add to Home Screen" منتخب کریں۔ اس کے بعد یہ انٹرنیٹ کے بغیر بھی چلے گی۔',
        android: 'اسے ہوم اسکرین پر لگائیں۔ اس کے بعد یہ انٹرنیٹ کے بغیر بھی چلے گی۔',
        install: 'انسٹال',
        apk: 'اینڈرائیڈ ایپ (APK)',
        close: 'انسٹال کی ہدایت چھپائیں',
    },
};

function readDismissed()
{
    try
    {
        return window.localStorage.getItem(DISMISS_KEY) === '1';
    }
    catch
    {
        return false;
    }
}

function alreadyInstalled()
{
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches === true;
    return standalone || window.navigator.standalone === true;
}

function detectDevice()
{
    const ua = window.navigator.userAgent;
    const iPadAsMac = /Macintosh/.test(ua) && window.navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/.test(ua) || iPadAsMac)
    {
        return 'ios';
    }
    if (/Android/.test(ua))
    {
        return 'android';
    }
    return 'other';
}

export default function InstallHint({ lang, theme })
{
    const [visible, setVisible] = useState(false);
    const [device, setDevice] = useState('other');
    const [promptEvent, setPromptEvent] = useState(null);

    useEffect(() =>
    {
        if (Platform.OS !== 'web')
        {
            return undefined;
        }
        if (alreadyInstalled() === true || readDismissed() === true)
        {
            return undefined;
        }

        // navigator only exists after mount, so this has to run here
        const kind = detectDevice();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDevice(kind);
        // desktop only shows the tip once chrome says installing is possible
        if (kind !== 'other')
        {
            setVisible(true);
        }

        const onPrompt = (e) =>
        {
            e.preventDefault();
            setPromptEvent(e);
            setVisible(true);
        };
        window.addEventListener('beforeinstallprompt', onPrompt);
        return () => window.removeEventListener('beforeinstallprompt', onPrompt);
    }, []);

    if (visible === false)
    {
        return null;
    }

    const isUrdu = lang === 'ur';
    const t = isUrdu ? COPY.ur : COPY.en;
    const textFont = isUrdu ? 'NastaliqRegular' : 'Poppins-Regular';
    const titleFont = isUrdu ? 'NastaliqBold' : 'Poppins-Bold';
    const align = isUrdu ? 'right' : 'left';
    const row = isUrdu ? 'row-reverse' : 'row';

    const dismiss = () =>
    {
        setVisible(false);
        try
        {
            window.localStorage.setItem(DISMISS_KEY, '1');
        }
        catch
        {
            // private mode, nothing to remember
        }
    };

    const install = async () =>
    {
        if (promptEvent === null)
        {
            return;
        }
        promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        setPromptEvent(null);
        if (choice.outcome === 'accepted')
        {
            setVisible(false);
        }
    };

    return (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.accent }]}>
            <View style={[styles.head, { flexDirection: row }]}>
                <Ionicons name="download-outline" size={20} color={theme.accent} />
                <Text
                    style={[styles.title, {
                        color: theme.text,
                        fontFamily: titleFont,
                        textAlign: align,
                        lineHeight: isUrdu ? urduLineHeight(15) : 20,
                    }]}>
                    {t.title}
                </Text>
                <TouchableOpacity
                    onPress={dismiss}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={t.close}>
                    <Ionicons name="close" size={20} color={theme.muted} />
                </TouchableOpacity>
            </View>

            <Text
                style={[styles.body, {
                    color: theme.muted,
                    fontFamily: textFont,
                    textAlign: align,
                    lineHeight: isUrdu ? urduLineHeight(13) : 19,
                }]}>
                {device === 'ios' ? t.ios : t.android}
            </Text>

            {device !== 'ios' && (
                <View style={[styles.actions, { flexDirection: row }]}>
                    {promptEvent !== null && (
                        <TouchableOpacity
                            style={[styles.btn, { backgroundColor: theme.accent }]}
                            onPress={install}
                            accessibilityRole="button">
                            <Text style={[styles.btnText, { color: theme.bg, fontFamily: titleFont }]}>{t.install}</Text>
                        </TouchableOpacity>
                    )}
                    {device === 'android' && (
                        <TouchableOpacity
                            style={[styles.btn, styles.btnGhost, { borderColor: theme.accent }]}
                            onPress={() => Linking.openURL(APK_URL)}
                            accessibilityRole="link">
                            <Text style={[styles.btnText, { color: theme.accent, fontFamily: titleFont }]}>{t.apk}</Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
        marginBottom: 18,
        gap: 6,
    },
    head: {
        alignItems: 'center',
        gap: 8,
    },
    title: {
        flex: 1,
        fontSize: 15,
    },
    body: {
        fontSize: 13,
    },
    actions: {
        gap: 10,
        marginTop: 6,
        flexWrap: 'wrap',
    },
    btn: {
        minHeight: 40,
        paddingHorizontal: 16,
        borderRadius: 999,
        justifyContent: 'center',
    },
    btnGhost: {
        borderWidth: 1.5,
    },
    btnText: {
        fontSize: 14,
        lineHeight: 30,
    },
});
