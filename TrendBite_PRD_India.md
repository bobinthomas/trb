# Product Requirements Document (PRD): TrendBite – Viral Recipe Discovery & Instant Shoppable Ingredients App (India-Focused Adaptation)

## 1. Product Overview
**Product Name:** TrendBite (suggested; alternatives: ViralEats, ReelRasoi, CookTok India)

**Description:**  
TrendBite is a mobile-first app (Android/iOS priority on Android for India) that automatically discovers and curates the most trending recipes from social media (Instagram Reels, YouTube Shorts, TikTok-like platforms, Pinterest, Reddit), rates them, extracts clean ingredient lists and steps using AI, and provides seamless, geo-aware shopping integration with India's quick-commerce leaders (Blinkit, Zepto, Swiggy Instamart, BigBasket).

**Vision:**  
Bridge the gap between viral reel inspiration and instant cooking action in India, where users see trending recipes (e.g., Korean corn dogs, loaded Maggi, cloud bread) but struggle to source ingredients quickly.

**Target Launch Date:** Q3 2026 (MVP focused on Tier-1 cities)

## 2. Problem Statement & Market Opportunity
- Viral food trends explode on Reels/Shorts in India (e.g., 2025 trends: tteokbokki, kunafa, swicy snacks, matcha lattes, fusion pavs).
- Users save recipes but rarely cook due to ingredient sourcing friction, especially exotic items.
- Quick-commerce penetration is massive (10-30 min delivery in metros/Tier-1/2), but no app proactively curates trends and makes them instantly shoppable.
- Market: Quick-commerce projected USD 70-90B by 2030; food discovery heavily social-media driven.

## 3. Target Users
- Primary: 18-35 urban Indians (metros + Tier-1/2 cities), heavy Reels/Shorts users.
- Key preferences: Vegetarian/Jain options, budget-conscious, quick meals.

## 4. Key Objectives & Success Metrics
- 500K downloads in Year 1 (India focus).
- 35%+ conversion from recipe view to cart initiation.
- KPIs: DAU/MAU > 35%, Affiliate revenue per active user > ₹150/month.

## 5. Core Features (Prioritized)

### MVP
1. **Automated Trend Discovery**
   - Daily/weekly Top 20-50 trending recipes from Instagram Reels, YouTube Shorts, etc.
   - AI extraction of ingredients/steps from videos (support Hindi + English audio/text).

2. **Recipe Rating System**
   - Score (0-100): Virality, Ease, Cost, Health, Veg/Non-Veg flag, Community sentiment.

3. **Shoppable Ingredients**
   - Standardized ingredient list with smart substitutions.
   - Geo-aware pricing/availability via Blinkit, Zepto, Instamart, BigBasket (deep links/scraping initially; partnerships later).
   - One-tap "Add All to Cart" → redirect to chosen app with pre-filled cart.

4. **India-Specific UX**
   - Filters: Vegetarian/Jain/No onion-garlic, Under ₹200, Under 30 min, Regional cuisines.
   - Bilingual: English + Hindi UI.

### Post-MVP
- User recipe imports from Reels.
- Meal planning.
- Price comparison across quick-commerce apps.
- Premium features.

## 6. User Flows
1. Onboarding: Location, dietary prefs (Veg/Jain), language.
2. Home: Trending leaderboard + personalized feed.
3. Recipe Detail: Video + steps + rating → "Shop Now" → Select app → Pre-filled cart.

## 7. Technical Requirements
- Backend: Python/FastAPI or Node.js.
- AI: Multimodal models for Hindi/English video extraction.
- Integrations: Quick-commerce deep links; web scraping for availability.
- Frontend: React Native (Android priority).

## 8. Monetization
- Primary: Affiliate commissions from quick-commerce partners.
- Secondary: Freemium subscription (₹99-199/month).

## 9. Risks & Mitigations
- Scraping changes → Multiple sources + user imports.
- Regional ingredient gaps → Smart substitutions + local alternatives.
- Competition → Differentiate with automated trending + multi-app comparison.

## 10. Roadmap
- Q1-Q2 2026: Prototype + beta in metros.
- Q3 2026: MVP launch.
- Q4 2026: Expand to Tier-2 cities.

---

You can copy the entire content above and save it as `TrendBite_PRD_India.md` on your device for a downloadable Markdown file.

Your TrendBite PRD (India-adapted version) is now stored in this format.

What would you like to do next? { store / validate }