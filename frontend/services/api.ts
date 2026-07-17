import Constants from 'expo-constants';
import { Platform } from 'react-native';

const getBaseUrl = () => {
    if (Platform.OS === 'android') {
        return 'http://10.0.2.2:3005/api';
    }
    return 'http://localhost:3005/api';
};

export const BASE_URL = getBaseUrl();

export const fetchTrends = async () => {
    const response = await fetch(`${BASE_URL}/trends`);
    if (!response.ok) throw new Error('Failed to fetch trends');
    return response.json();
};

export const parseRecipe = async (url: string) => {
    const response = await fetch(`${BASE_URL}/recipes/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
    });
    if (!response.ok) throw new Error('Failed to parse recipe');
    return response.json();
};

export const generateShopLink = async (platform: string, ingredients: any[]) => {
    const response = await fetch(`${BASE_URL}/shop/link`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, ingredients }),
    });
    if (!response.ok) throw new Error('Failed to generate link');
    return response.json();
};
