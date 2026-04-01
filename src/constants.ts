import { Plan, Post, SiteSettings } from "./types";

export const INITIAL_PLANS: Plan[] = [
  { id: '1', name: 'L망 선불 396 (10.3GB+)', data: '10.3GB + 3Mbps 무제한', voice: '기본제공', sms: '기본제공', price: 39600, isPopular: true },
  { id: '2', name: 'K망 선불 459 (20.3GB+)', data: '20.3GB + 3Mbps 무제한', voice: '기본제공', sms: '기본제공', price: 45900 },
  { id: '3', name: 'L망 선불 770 (무제한)', data: '11GB + 일2GB + 3Mbps', voice: '기본제공', sms: '기본제공', price: 77000 },
  { id: '4', name: 'K망 선불 299 (기본)', data: '300MB', voice: '기본제공', sms: '기본제공', price: 29900 },
];

export const INITIAL_POSTS: Post[] = [
  { id: '1', title: '앤텔레콤 셀프개통 가이드 (KT/LG)', content: '안녕하세요. 앤텔레콤 셀프개통 방법입니다...', author: '관리자', date: '2024-03-20', category: 'guide' },
  { id: '2', title: '3월 신규 요금제 출시 안내', content: '새로운 요금제가 출시되었습니다.', author: '관리자', date: '2024-03-15', category: 'notice' },
  { id: '3', title: '개통 너무 빨라서 좋아요!', content: '3분만에 개통했습니다. 추천합니다.', author: '김철수', date: '2024-03-10', category: 'review' },
];

export const INITIAL_SETTINGS: SiteSettings = {
  siteName: '앤텔레콤모바일',
  slogan: 'KT바로유심, LG모두의원칩 편의점 유심 셀프개통',
  primaryColor: '#E50914',
  contactNumber: '010-6419-0336',
  kakaoTalkUrl: 'http://pf.kakao.com/_eSGRn/chat',
  naverTalkUrl: 'https://talk.naver.com/ct/xxxx',
  logoUrl: 'https://i.ibb.co/W4v78sLC/removebg-preview.png',
};
