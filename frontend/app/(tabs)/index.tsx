import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { fetchTrends } from '../../services/api';

export default function HomeScreen() {
    const router = useRouter();
    const [trends, setTrends] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTrends();
    }, []);

    const loadTrends = async () => {
        try {
            const data = await fetchTrends();
            setTrends(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <ActivityIndicator size="large" color="#e91e63" style={styles.center} />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={trends}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.id, title: item.title, image: item.thumbnail, url: item.url } })}>
                        <Image source={{ uri: item.thumbnail }} style={styles.image} />
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.rating}>🔥 {item.rating}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: '#f0f0f0' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    card: { backgroundColor: '#fff', marginBottom: 10, borderRadius: 10, overflow: 'hidden' },
    image: { width: '100%', height: 200 },
    title: { fontSize: 18, fontWeight: 'bold', padding: 10 },
    rating: { fontSize: 14, color: '#e91e63', paddingHorizontal: 10, paddingBottom: 10 },
});
