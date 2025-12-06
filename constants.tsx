import { Client, PortfolioItem, Skill, DigitalMarketingCase } from './types';
import { Palette, Share2, Megaphone, Video, Camera, TrendingUp, Users, Layers } from 'lucide-react';

export const CLIENTS: string[] = [
  "ESPN", "Tang", "RM Trade International", "G++", "Addabaji", "BetMGM", 
  "Vitriol BD", "Dronetech BD", "Closet Dhaka", "SP Kitchen", "Top One", 
  "SS Suppliers", "Nurtaz", "Biyebari", "Hand Touch", "Dhakaiya Trend", 
  "ScrunchEase", "Dapper", "Amber Fashion", "Hasin’s Interior", 
  "Source Bangla", "Casuals by Littles", "The Decor", "BD Old Town Planner", 
  "Kebsiqa", "Kebabin", "Nahins Kebab", "Uptown Grillers", "Trenbuzz", 
  "SS Tours International", "Theo Tycho", "Smileys", "Feebee BD"
];

export const SKILLS: Skill[] = [
  { name: "Graphic Design", icon: "Palette" },
  { name: "Branding", icon: "Layers" },
  { name: "Social Media", icon: "Share2" },
  { name: "Digital Marketing", icon: "Megaphone" },
  { name: "Motion Graphics", icon: "Video" },
  { name: "Photography", icon: "Camera" },
  { name: "Strategy", icon: "TrendingUp" },
  { name: "Leadership", icon: "Users" },
];

export const DIGITAL_MARKETING_CASES: DigitalMarketingCase[] = [
  {
    id: 1,
    title: "Seasonal Campaign Strategy",
    description: "Revamped social strategy leading to record-breaking holiday sales.",
    metric: "+150% Engagement",
    beforeImage: "https://picsum.photos/id/101/600/400",
    afterImage: "https://picsum.photos/id/102/600/400"
  },
  {
    id: 2,
    title: "Brand Awareness Refresh",
    description: "Complete visual overhaul for a legacy brand entering new markets.",
    metric: "2.4M Reach",
    beforeImage: "https://picsum.photos/id/103/600/400",
    afterImage: "https://picsum.photos/id/104/600/400"
  },
  {
    id: 3,
    title: "Ad Conversion Optimization",
    description: "A/B testing creative assets to lower CPC and increase ROAS.",
    metric: "3.5x ROAS",
    beforeImage: "https://picsum.photos/id/106/600/400",
    afterImage: "https://picsum.photos/id/107/600/400"
  }
];

// Generate dummy portfolio items
export const PORTFOLIO_ITEMS: PortfolioItem[] = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  title: `Project ${i + 1}`,
  category: ['Social Media', 'Ads', 'Logo', 'Branding', 'Campaign'][i % 5] as any,
  imageUrl: `https://picsum.photos/id/${i + 20}/500/625` // 4:5 Aspect Ratio
}));

export const WHY_ME_POINTS = [
  "Consistent brand storytelling across all platforms",
  "Fast turnaround with premium quality assurance",
  "Experience working with 40+ global and local brands",
  "Data-driven marketing approach maximizing ROI",
  "Social media strategies that tangibly boost engagement",
  "Proven record of increasing brand visibility dramatically",
  "Ability to handle large-scale, multi-channel campaigns",
  "Complete branding + design + marketing under one roof"
];
