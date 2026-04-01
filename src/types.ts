export interface Plan {
  id: string;
  name: string;
  data: string;
  voice: string;
  sms: string;
  price: number;
  isPopular?: boolean;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: 'notice' | 'guide' | 'review';
}

export interface SiteSettings {
  siteName: string;
  slogan: string;
  primaryColor: string;
  contactNumber: string;
  kakaoTalkUrl: string;
  naverTalkUrl: string;
  logoUrl?: string;
}
