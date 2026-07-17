import { View, Text, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { STRINGS } from '../constants/Strings';

export default function OnboardingScreen() {
    const router = useRouter();
    const [lang, setLang] = useState<'en' | 'hi'>('en');

    const t = STRINGS[lang];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{t.welcome}</Text>
            <Text style={styles.subtitle}>{t.subtitle}</Text>
            <Button title={t.getStarted} onPress={() => router.replace('/(tabs)')} />

            <View style={styles.langSwitch}>
                <Button title="English" onPress={() => setLang('en')} disabled={lang === 'en'} />
                <Button title="हिंदी" onPress={() => setLang('hi')} disabled={lang === 'hi'} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 32, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
    subtitle: { fontSize: 18, color: '#666', marginBottom: 30, textAlign: 'center' },
    langSwitch: { flexDirection: 'row', marginTop: 50, gap: 20 },
});
