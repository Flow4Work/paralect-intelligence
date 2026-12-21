/* Portfolio profile: what this clone is for, and therefore which connections are relevant.
   The factory rewrites this file per company (markets, job role, enabled features).
   Regional providers (Naver) appear only when the portfolio's target market includes KR. */
export type MarketCode = 'KR' | 'US' | 'EU' | 'JP' | 'SEA' | 'GLOBAL';

export type PortfolioProfile = {
  brand: string;
  domain: string;
  markets: MarketCode[];
  jobRole: string;
  features: string[];
};

export const profile: PortfolioProfile = {
  brand: 'Paralect',
  domain: 'paralect.com',
  markets: ['US', 'EU'],
  jobRole: 'AI product maker / vibe-coder',
  features: ['ai-chat', 'ai-summary', 'judgement', 'creator-scout', 'keyword-research', 'source-extraction', 'traffic-estimate', 'competitor-benchmark'],
};

export function marketAllows(code: MarketCode): boolean {
  if (code === 'GLOBAL') return true;
  return profile.markets.includes(code);
}

export function hasFeature(id: string): boolean {
  return profile.features.includes(id);
}

export const showsKoreanProviders = (): boolean => marketAllows('KR');
