export interface RatingParams {
    virality: number; // 0-100
    ease: number; // 0-100
    cost: number; // 0-100
    health: number; // 0-100
}

export const calculateRating = (params: RatingParams): number => {
    // Simple weighted average
    // Virality: 40%, Ease: 30%, Cost: 20%, Health: 10%
    const score =
        params.virality * 0.4 +
        params.ease * 0.3 +
        params.cost * 0.2 +
        params.health * 0.1;
    return Math.round(score);
};
