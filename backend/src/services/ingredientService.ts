export interface Ingredient {
    name: string;
    quantity: string;
    unit: string;
}

export const parseIngredients = async (recipeUrl: string): Promise<Ingredient[]> => {
    // Mock LLM extraction
    // later: call OpenAI/Gemini API
    return [
        { name: 'Noodles', quantity: '1', unit: 'packet' },
        { name: 'Gochujang', quantity: '1', unit: 'tbsp' },
        { name: 'Cheese', quantity: '1', unit: 'slice' },
    ];
};
