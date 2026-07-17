import { View, Text, StyleSheet, Image, Button, ScrollView, Alert, Linking } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { parseRecipe, generateShopLink } from '../../services/api';

export default function RecipeDetailScreen() {
    const { id, title, image, url } = useLocalSearchParams();
    const [ingredients, setIngredients] = useState<any[]>([]);
    const [parsing, setParsing] = useState(false);

    const handleParse = async () => {
        setParsing(true);
        try {
            const data = await parseRecipe(url as string);
            setIngredients(data.ingredients);
        } catch (error) {
            Alert.alert('Error', 'Failed to parse ingredients');
        } finally {
            setParsing(false);
        }
    };

    const handleShop = async (platform: string) => {
        try {
            const data = await generateShopLink(platform, ingredients);
            if (data.link) {
                Linking.openURL(data.link);
            } else {
                Alert.alert('Error', 'Could not generate link');
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to generate link');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: image as string }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Button
                    title={parsing ? "Analyzing Recipe..." : "Get Ingredients (AI)"}
                    onPress={handleParse}
                    disabled={parsing || ingredients.length > 0}
                />

                {ingredients.length > 0 && (
                    <View style={styles.ingredients}>
                        <Text style={styles.sectionTitle}>Ingredients:</Text>
                        {ingredients.map((ing, idx) => (
                            <Text key={idx} style={styles.ingItem}>• {ing.quantity} {ing.unit} {ing.name}</Text>
                        ))}

                        <View style={styles.shopButtons}>
                            <Text style={styles.sectionTitle}>Shop now on:</Text>
                            <View style={styles.buttonGap} />
                            <Button title="Blinkit" color="#F4C745" onPress={() => handleShop('blinkit')} />
                            <View style={styles.buttonGap} />
                            <Button title="Instamart" color="#FC8019" onPress={() => handleShop('instamart')} />
                        </View>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    image: { width: '100%', height: 250 },
    content: { padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    ingredients: { marginTop: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10, marginTop: 10 },
    ingItem: { fontSize: 16, marginBottom: 5 },
    shopButtons: { marginTop: 20 },
    buttonGap: { height: 10 },
});
