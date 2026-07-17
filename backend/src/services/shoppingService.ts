import { Ingredient } from './ingredientService';

export const generateDeepLink = (platform: 'blinkit' | 'instamart', ingredients: Ingredient[]): string => {
    // Mock deep link generation
    // Blinkit deep link format (example): blinkit://search?q=query
    // For MVP we might just search the first item or a "cart" concept if supported

    // Real implementation would be more complex, adding multiple items or using a specific cart API if available.
    // For now, we'll just search for the first ingredient as a demo.

    const query = ingredients.map(i => i.name).join(' ');
    const encodedQuery = encodeURIComponent(query);

    if (platform === 'blinkit') {
        return `blinkit://search?q=${encodedQuery}`;
    } else if (platform === 'instamart') {
        return `swiggy://instamart/search?q=${encodedQuery}`;
    }
    return '';
};
