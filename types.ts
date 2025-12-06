export interface PortfolioItem {
  id: number;
  title: string;
  category: 'Social Media' | 'Ads' | 'Logo' | 'Branding' | 'Campaign';
  imageUrl: string;
}

export interface Client {
  name: string;
  logoUrl?: string; // Optional if we use text logos or placeholders
}

export interface Skill {
  name: string;
  icon: string; // Lucide icon name
}

export interface DigitalMarketingCase {
  id: number;
  title: string;
  description: string;
  metric: string;
  beforeImage: string;
  afterImage: string;
}