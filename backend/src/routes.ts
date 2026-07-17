import express from 'express';
import { getTrendingRecipes } from './services/trendService';
import { parseIngredients } from './services/ingredientService';
import { generateDeepLink } from './services/shoppingService';

const router = express.Router();

// Get trending recipes
router.get('/trends', async (req, res) => {
    try {
        const trends = await getTrendingRecipes();
        res.json(trends);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch trends' });
    }
});

// Parse ingredients from a recipe URL
router.post('/recipes/parse', async (req, res) => {
    const { url } = req.body;
    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }
    try {
        const ingredients = await parseIngredients(url);
        res.json({ ingredients });
    } catch (error) {
        res.status(500).json({ error: 'Failed to parse ingredients' });
    }
});

// Generate shopping deep link
router.post('/shop/link', (req, res) => {
    const { platform, ingredients } = req.body;
    if (!platform || !ingredients) {
        return res.status(400).json({ error: 'Platform and ingredients are required' });
    }
    const link = generateDeepLink(platform, ingredients);
    res.json({ link });
});

export default router;
