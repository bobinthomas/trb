interface Trend {
    id: string;
    title: string;
    source: 'Instagram' | 'YouTube';
    url: string;
    thumbnail: string;
    rating: number;
}

export const getTrendingRecipes = async (): Promise<Trend[]> => {
    // Mock data for MVP
    return [
        {
            id: '1',
            title: 'Spicy Korean Noodles',
            source: 'Instagram',
            url: 'https://instagram.com/reel/123456',
            thumbnail: 'https://via.placeholder.com/150',
            rating: 95,
        },
        {
            id: '2',
            title: 'Cloud Bread',
            source: 'YouTube',
            url: 'https://youtube.com/shorts/abcdef',
            thumbnail: 'https://via.placeholder.com/150',
            rating: 88,
        },
    ];
};
