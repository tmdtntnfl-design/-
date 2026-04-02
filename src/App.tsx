import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MessageCircle, ChevronRight, 
  Smartphone, CreditCard, ShieldCheck, Settings, 
  BarChart3, FileText, Palette, Plus, Trash2, Edit2,
  ExternalLink, Home as HomeIcon, HelpCircle, Info
} from 'lucide-react';
import { cn } from './lib/utils';
import { INITIAL_PLANS, INITIAL_POSTS, INITIAL_SETTINGS } from './constants';
import { Plan, Post, SiteSettings } from './types';

// --- Components ---

const Navbar = ({ settings }: { settings: SiteSettings }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: '홈', path: '/' },
    { name: '개통방법', path: 'https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx', isExternal: true },
    { name: '요금제안내', path: 'https://www.n-telecom.co.kr/ucl5653/view/plan/phone_plan.aspx', isExternal: true },
    { name: '고객센터', path: '/support' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <a href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" className="flex items-center space-x-3">
            {settings.logoUrl ? (
              <img 
                src={settings.logoUrl} 
                alt={settings.siteName} 
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Smartphone className="text-white w-6 h-6" />
              </div>
            )}
            <span className="bg-primary text-white px-3 py-1 rounded-md text-xs font-bold shadow-sm hover:bg-primary/90 transition-colors">
              개통하기
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              item.isExternal ? (
                <a
                  key={item.path}
                  href={item.path}
                  className="text-sm font-medium transition-colors hover:text-primary text-text-muted"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    location.pathname === item.path ? "text-primary" : "text-text-muted"
                  )}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={() => setIsOpen(!isOpen)} className="text-text-main">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                item.isExternal ? (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-4 text-base font-medium text-text-main hover:bg-gray-50 rounded-md"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-4 text-base font-medium text-text-main hover:bg-gray-50 rounded-md"
                  >
                    {item.name}
                  </Link>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ settings }: { settings: SiteSettings }) => (
  <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-4 mb-6">
            <a 
              href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" 
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              {settings.logoUrl ? (
                <img 
                  src={settings.logoUrl} 
                  alt={settings.siteName} 
                  className="h-8 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <Smartphone className="text-primary w-6 h-6" />
              )}
              <span className="text-xl font-bold">{settings.siteName}</span>
            </a>
            <a 
              href="https://info.n-telecom.co.kr/customers/event_view.jsp?idx=455"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img 
                src="https://i.ibb.co/QjM4Rwwf/image.jpg" 
                alt="Event" 
                className="h-48 w-auto object-contain rounded shadow-sm"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
          <p className="text-text-muted text-sm leading-relaxed max-w-md">
            앤텔레콤모바일은 KT/LG 공식 대리점으로, 누구나 쉽고 빠르게 3분 안에 셀프 개통할 수 있는 서비스를 제공합니다. 신용불량, 미납 연체자도 본인 명의 개통이 가능합니다.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-text-main mb-6 uppercase tracking-wider">고객지원</h4>
          <ul className="space-y-4 text-sm text-text-muted">
            <li>상담시간: 평일/주말 24시간</li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>{settings.contactNumber}</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-text-main mb-6 uppercase tracking-wider">바로가기</h4>
          <ul className="space-y-4 text-sm text-text-muted">
            <li><a href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" className="hover:text-primary">개통방법 안내</a></li>
            <li><a href="https://www.n-telecom.co.kr/ucl5653/view/plan/phone_plan.aspx" className="hover:text-primary">요금제 비교</a></li>
            <li><a href="https://www.n-telecom.co.kr/ucl5653/view/service/faq.aspx##" className="hover:text-primary">자주 묻는 질문</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-xs text-text-muted">© 2024 {settings.siteName}. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href={settings.kakaoTalkUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary text-xs">카카오톡 상담</a>
          <a href={settings.naverTalkUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary text-xs">네이버 톡톡</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const Home = ({ settings, plans }: { settings: SiteSettings, plans: Plan[] }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sliderImages = [
    "https://i.ibb.co/mr3XpJyZ/003.png",
    "https://i.ibb.co/LDy3rMdp/002.png",
    "https://i.ibb.co/sp7GJWjJ/005.png",
    "https://i.ibb.co/KcVYrNq2/001.png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative pt-8 pb-20 lg:pt-12 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-12 relative overflow-hidden rounded-3xl shadow-xl">
          <AnimatePresence mode="wait">
            {currentImageIndex === 3 ? (
              <motion.a
                key={currentImageIndex}
                href="http://info.n-telecom.co.kr/customers/event_view.jsp?idx=455"
                target="_blank"
                rel="noreferrer"
                className="block cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <img 
                  src={sliderImages[currentImageIndex]} 
                  alt={`배너 이미지 ${currentImageIndex + 1}`} 
                  className="w-full h-auto block"
                  referrerPolicy="no-referrer"
                />
              </motion.a>
            ) : (
              <motion.img 
                key={currentImageIndex}
                src={sliderImages[currentImageIndex]} 
                alt={`배너 이미지 ${currentImageIndex + 1}`} 
                className="w-full h-auto block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                referrerPolicy="no-referrer"
              />
            )}
          </AnimatePresence>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="h-px w-full bg-gradient-to-r from-gray-200 to-transparent mb-10" />
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-text-main leading-tight mb-10">
                <span className="text-[#00BFA5]">KT바로유심</span>, <span className="text-[#E50914]">LG모두의원칩</span><br />
                <span className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold text-text-muted">편의점 유심 셀프개통</span>
              </h1>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                  셀프개통하기 <ChevronRight className="ml-2 w-5 h-5" />
                </a>
                <a href={settings.kakaoTalkUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-white border border-gray-200 text-text-main font-bold rounded-xl hover:bg-gray-50 transition-all">
                  카카오채널 문의하기
                </a>
              </div>
              <p className="mt-10 text-lg text-text-muted leading-relaxed max-w-lg">
                유심 구매부터 개통까지 단 3분! <br />
                복잡한 서류 없이 스마트폰 하나로 본인 명의 개통을 완료하세요.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 lg:mt-0 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://i.ibb.co/tT8dx2sz/001.png" 
                  alt="Smartphone activation" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* USIM Choice Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8 leading-tight">어떤 유심을 가지고<br />계신가요?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-10 pt-4 rounded-3xl shadow-sm border border-gray-100 text-left"
            >
              <div className="flex items-center space-x-3 mb-6">
                <h3 className="text-2xl font-bold text-[#00BFA5] whitespace-nowrap">KT 바로유심</h3>
                <img 
                  src="https://i.ibb.co/C53yJ42B/logo-ktdirect.png" 
                  alt="KT 바로유심 로고" 
                  className="h-12 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-text-muted mb-8 leading-relaxed">
                이마트24, CU 등 편의점에서 '바로유심'을 구매하세요. 
                NFC 기능이 포함되어 있어 교통카드 사용이 가능합니다.
              </p>
              <a href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" className="inline-flex items-center justify-center w-full py-4 bg-[#00BFA5] text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-md shadow-[#00BFA5]/20">
                KT바로유심 개통하기 <ChevronRight className="ml-2 w-5 h-5" />
              </a>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-10 pt-4 rounded-3xl shadow-sm border border-gray-100 text-left"
            >
              <div className="flex items-center space-x-3 mb-6">
                <h3 className="text-2xl font-bold text-[#E50914] whitespace-nowrap">LG 모두의원칩</h3>
                <img 
                  src="https://i.ibb.co/FbVtV0Zj/image.png" 
                  alt="LG 모두의원칩 로고" 
                  className="h-12 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-text-muted mb-8 leading-relaxed">
                이마트24에서 구매 가능한 LG U+ 공용 유심입니다. 
                가장 넓은 호환성을 자랑하며 간편하게 개통됩니다.
              </p>
              <a href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" className="inline-flex items-center justify-center w-full py-4 bg-[#E50914] text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-md shadow-[#E50914]/20">
                LG모두의원칩 개통하기 <ChevronRight className="ml-2 w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-bold mb-4">3분 개통 프로세스</h2>
            <p className="text-text-muted">복잡한 절차 없이 앱 하나로 끝내는 간편 개통</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: '유심 구매', desc: '편의점 또는 퀵배송으로 유심 준비', icon: Smartphone },
              { step: '02', title: '앱 설치', desc: '앤텔레콤 멤버십 앱 설치', icon: Smartphone },
              { step: '03', title: '정보 입력', desc: '본인인증 및 개통 정보 입력', icon: FileText },
              { step: '04', title: '개통 완료', desc: '승인 요청 후 즉시 사용 가능', icon: ShieldCheck },
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="w-20 h-20 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <span className="absolute top-0 right-1/2 translate-x-12 text-5xl font-black text-gray-100 -z-10">{item.step}</span>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Plans Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="text-left">
              <h2 className="text-3xl font-bold mb-4">인기 요금제</h2>
              <p className="text-text-muted">가장 많은 고객님이 선택하신 베스트 요금제입니다.</p>
            </div>
            <Link to="/plans" className="text-primary font-bold flex items-center hover:underline hidden md:flex">
              전체 요금제 보기 <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.filter(p => p.isPopular).concat(plans.slice(0, 2)).slice(0, 3).map((plan) => (
              <div key={plan.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
                {plan.isPopular && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                    Best
                  </div>
                )}
                <h3 className="text-xl font-bold mb-6">{plan.name}</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">데이터</span>
                    <span className="font-bold">{plan.data}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">음성/문자</span>
                    <span className="font-bold">{plan.voice}</span>
                  </div>
                </div>
                <div className="flex items-baseline space-x-1 mb-8">
                  <span className="text-3xl font-black text-primary">{plan.price.toLocaleString()}</span>
                  <span className="text-sm text-text-muted">원 / 월</span>
                </div>
                <a href="https://www.n-telecom.co.kr/ucl5653/view/open/selfopen_explain.aspx" className="block w-full py-4 bg-gray-900 text-white text-center font-bold rounded-xl hover:bg-black transition-colors">
                  이 요금제로 개통하기
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const GuidePage = ({ settings }: { settings: SiteSettings }) => {
  const [activeType, setActiveType] = useState<'kt' | 'lg'>('kt');

  return (
    <div className="pt-32 pb-24 max-w-5xl mx-auto px-4">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black mb-4 tracking-tight">셀프 개통 가이드</h1>
        <p className="text-text-muted">누구나 따라 할 수 있는 3분 완성 개통 프로세스</p>
      </div>

      <div className="flex justify-center mb-12">
        <div className="inline-flex p-1 bg-gray-100 rounded-2xl">
          <button 
            onClick={() => setActiveType('kt')}
            className={cn(
              "px-8 py-3 rounded-xl text-sm font-bold transition-all",
              activeType === 'kt' ? "bg-white text-primary shadow-sm" : "text-text-muted hover:text-text-main"
            )}
          >
            KT 망 (바로유심)
          </button>
          <button 
            onClick={() => setActiveType('lg')}
            className={cn(
              "px-8 py-3 rounded-xl text-sm font-bold transition-all",
              activeType === 'lg' ? "bg-white text-gray-900 shadow-sm" : "text-text-muted hover:text-text-main"
            )}
          >
            LG 망 (모두의원칩)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-8 flex items-center">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs mr-3">1</span>
              유심 준비 및 앱 설치
            </h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold mb-1">앤텔레콤 멤버십 앱 설치</p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    스토어에서 '앤텔레콤 멤버십 {activeType.toUpperCase()}망' 앱을 설치해 주세요.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold mb-1">유심 정보 확인</p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    구매하신 유심 뒷면의 모델코드와 일련번호 8자리를 확인해 주세요.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-8 flex items-center">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs mr-3">2</span>
              개통 정보 입력
            </h2>
            <div className="space-y-8">
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <p className="text-sm font-bold text-primary mb-2">가장 중요한 단계!</p>
                <p className="text-lg font-black mb-1">태블릿 소유자 번호: 2877148</p>
                <p className="text-xs text-text-muted">번호를 정확히 입력하셔야 담당자가 즉시 확인 후 승인해 드립니다.</p>
              </div>
              <div className="space-y-4">
                <p className="text-sm text-text-muted">
                  • 신규개통 - 선불 선택 <br />
                  • 본인인증 (네이버, 카카오, 토스 등) <br />
                  • 사용할 번호 뒤 4자리 선택 <br />
                  • 유심 번호 입력 및 요금제 선택
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-[#FEE500] p-8 rounded-3xl text-[#3C1E1E]">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <img 
                src="https://i.ibb.co/wNp4H679/image.png" 
                alt="KakaoTalk" 
                className="mr-2 w-6 h-6 object-contain"
                referrerPolicy="no-referrer"
              />
              도움이 필요하신가요?
            </h3>
            <p className="text-[#3C1E1E]/70 text-sm mb-8 leading-relaxed">
              개통 과정에서 어려움이 있다면 언제든 문의주세요. 전문가가 실시간으로 도와드립니다.
            </p>
            <a 
              href={settings.kakaoTalkUrl} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center w-full py-4 bg-[#3C1E1E] text-white font-bold rounded-xl hover:opacity-90 transition-all"
            >
              카톡으로 문의하기
            </a>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4">준비물 체크리스트</h3>
            <ul className="space-y-3 text-sm text-text-muted">
              <li className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-green-500" /> 신분증 (주민등록증/운전면허증)</li>
              <li className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-green-500" /> 본인 명의 인증 수단</li>
              <li className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-green-500" /> 미사용 새 유심</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const PlansPage = ({ plans, settings }: { plans: Plan[], settings: SiteSettings }) => (
  <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
    <div className="text-center mb-16">
      <h1 className="text-4xl font-black mb-4 tracking-tight">요금제 비교</h1>
      <p className="text-text-muted">사용 패턴에 맞는 최적의 선불 요금제를 선택하세요.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
      {plans.filter(p => p.isPopular).map((plan) => (
        <div key={plan.id} className="bg-white p-10 rounded-[2.5rem] border-2 border-primary shadow-xl shadow-primary/5 relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest">
            Most Popular
          </div>
          <h3 className="text-2xl font-bold mb-8">{plan.name}</h3>
          <div className="space-y-6 mb-10">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">데이터</span>
              <span className="font-bold">{plan.data}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">음성</span>
              <span className="font-bold">{plan.voice}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">문자</span>
              <span className="font-bold">{plan.sms}</span>
            </div>
          </div>
          <div className="flex items-baseline space-x-1 mb-10">
            <span className="text-4xl font-black text-primary">{plan.price.toLocaleString()}</span>
            <span className="text-sm text-text-muted">원 / 월</span>
          </div>
          <button 
            onClick={() => window.open(settings.kakaoTalkUrl, '_blank')}
            className="w-full py-5 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
          >
            지금 바로 개통하기
          </button>
        </div>
      ))}
      {plans.filter(p => !p.isPopular).slice(0, 2).map((plan) => (
        <div key={plan.id} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <h3 className="text-2xl font-bold mb-8">{plan.name}</h3>
          <div className="space-y-6 mb-10">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">데이터</span>
              <span className="font-bold">{plan.data}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">음성</span>
              <span className="font-bold">{plan.voice}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">문자</span>
              <span className="font-bold">{plan.sms}</span>
            </div>
          </div>
          <div className="flex items-baseline space-x-1 mb-10">
            <span className="text-4xl font-black text-text-main">{plan.price.toLocaleString()}</span>
            <span className="text-sm text-text-muted">원 / 월</span>
          </div>
          <button 
            onClick={() => window.open(settings.kakaoTalkUrl, '_blank')}
            className="w-full py-5 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all"
          >
            선택하기
          </button>
        </div>
      ))}
    </div>

    <div className="bg-gray-50 rounded-[3rem] p-12">
      <h3 className="text-2xl font-bold mb-8 text-center">전체 요금제 리스트</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-bold text-text-muted uppercase tracking-widest border-b border-gray-200">
              <th className="pb-6 px-4">요금제</th>
              <th className="pb-6 px-4">데이터</th>
              <th className="pb-6 px-4">음성/문자</th>
              <th className="pb-6 px-4 text-right">월 이용료</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {plans.map((plan) => (
              <tr key={plan.id} className="hover:bg-white transition-colors group">
                <td className="py-6 px-4 font-bold group-hover:text-primary">{plan.name}</td>
                <td className="py-6 px-4 text-sm text-text-muted">{plan.data}</td>
                <td className="py-6 px-4 text-sm text-text-muted">{plan.voice}</td>
                <td className="py-6 px-4 text-right font-bold">{plan.price.toLocaleString()}원</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const SupportPage = ({ posts, settings }: { posts: Post[], settings: SiteSettings }) => (
  <div className="pt-32 pb-24 max-w-4xl mx-auto px-4">
    <h1 className="text-4xl font-bold mb-12 text-center">고객센터</h1>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      <div className="bg-[#FEE500] p-8 rounded-3xl text-[#3C1E1E]">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <img 
            src="https://i.ibb.co/wNp4H679/image.png" 
            alt="KakaoTalk" 
            className="mr-2 w-8 h-8 object-contain"
            referrerPolicy="no-referrer"
          /> 
          카카오톡 상담
        </h3>
        <p className="text-[#3C1E1E]/80 text-sm mb-6">실시간으로 개통 승인 및 궁금한 점을 해결해 드립니다.</p>
        <a 
          href={settings.kakaoTalkUrl} 
          target="_blank" 
          rel="noreferrer"
          className="inline-flex items-center justify-center w-full py-3 bg-[#3C1E1E] text-white font-bold rounded-xl hover:opacity-90 transition-all"
        >
          상담 시작하기
        </a>
      </div>
      <div className="bg-gray-900 p-8 rounded-3xl text-white">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <Phone className="mr-2 w-6 h-6" /> 전화 상담
        </h3>
        <p className="text-white/80 text-sm mb-6">전문 상담원이 친절하게 안내해 드립니다.</p>
        <button className="w-full py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20">{settings.contactNumber}</button>
      </div>
    </div>

    <div className="space-y-8">
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold">공지사항 및 가이드</h2>
        <div className="flex space-x-4 text-sm">
          <button className="text-primary font-bold">전체</button>
          <button className="text-text-muted">공지</button>
          <button className="text-text-muted">가이드</button>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {posts.map((post) => (
          <div key={post.id} className="py-6 group cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded uppercase",
                post.category === 'notice' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
              )}>
                {post.category === 'notice' ? '공지' : '가이드'}
              </span>
              <span className="text-xs text-text-muted">{post.date}</span>
            </div>
            <h3 className="font-bold group-hover:text-primary transition-colors">{post.title}</h3>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- Admin Dashboard ---

const AdminDashboard = ({ 
  settings, setSettings, 
  plans, setPlans, 
  posts, setPosts 
}: { 
  settings: SiteSettings, setSettings: any,
  plans: Plan[], setPlans: any,
  posts: Post[], setPosts: any
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'cms' | 'design'>('stats');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Settings className="text-primary w-6 h-6" />
            <span className="font-bold">관리자 모드</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('stats')}
            className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all", activeTab === 'stats' ? "bg-primary text-white" : "text-text-muted hover:bg-gray-100")}
          >
            <BarChart3 className="w-5 h-5" /> <span>대시보드 통계</span>
          </button>
          <button 
            onClick={() => setActiveTab('cms')}
            className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all", activeTab === 'cms' ? "bg-primary text-white" : "text-text-muted hover:bg-gray-100")}
          >
            <FileText className="w-5 h-5" /> <span>게시물/요금제 관리</span>
          </button>
          <button 
            onClick={() => setActiveTab('design')}
            className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all", activeTab === 'design' ? "bg-primary text-white" : "text-text-muted hover:bg-gray-100")}
          >
            <Palette className="w-5 h-5" /> <span>사이트 디자인 설정</span>
          </button>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <Link to="/" className="flex items-center space-x-2 text-xs text-text-muted hover:text-primary">
            <ExternalLink className="w-4 h-4" /> <span>사용자 페이지로 이동</span>
          </Link>
        </div>
      </aside>

      {/* Admin Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10 flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {activeTab === 'stats' && '대시보드 통계'}
            {activeTab === 'cms' && '게시물 및 요금제 관리'}
            {activeTab === 'design' && '사이트 디자인 설정'}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-text-muted">tmdtntnfl@gmail.com</span>
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          </div>
        </header>

        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <p className="text-sm text-text-muted mb-2">오늘 방문자</p>
              <h3 className="text-3xl font-black">1,284</h3>
              <div className="mt-4 text-xs text-green-600 font-bold">+12% vs 어제</div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <p className="text-sm text-text-muted mb-2">개통 문의 접수</p>
              <h3 className="text-3xl font-black">42</h3>
              <div className="mt-4 text-xs text-primary font-bold">미확인 5건</div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <p className="text-sm text-text-muted mb-2">인기 요금제</p>
              <h3 className="text-xl font-bold">L망 선불 396</h3>
              <div className="mt-4 text-xs text-text-muted">전체 비중 45%</div>
            </div>
          </div>
        )}

        {activeTab === 'cms' && (
          <div className="space-y-12">
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">요금제 목록</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg">
                  <Plus className="w-4 h-4" /> <span>요금제 추가</span>
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {plans.map(plan => (
                  <div key={plan.id} className="py-4 flex justify-between items-center">
                    <div>
                      <span className="font-bold">{plan.name}</span>
                      <span className="ml-4 text-sm text-text-muted">{plan.price.toLocaleString()}원</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-primary"><Edit2 className="w-4 h-4" /></button>
                      <button className="p-2 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">게시물 목록</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg">
                  <Plus className="w-4 h-4" /> <span>글쓰기</span>
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {posts.map(post => (
                  <div key={post.id} className="py-4 flex justify-between items-center">
                    <div>
                      <span className="font-bold">{post.title}</span>
                      <span className="ml-4 text-xs text-text-muted">{post.date}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-primary"><Edit2 className="w-4 h-4" /></button>
                      <button className="p-2 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'design' && (
          <div className="max-w-2xl bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold mb-2">로고 이미지 URL</label>
                <input 
                  type="text" 
                  value={settings.logoUrl || ''} 
                  onChange={(e) => setSettings({...settings, logoUrl: e.target.value})}
                  placeholder="https://example.com/logo.png"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" 
                />
                {settings.logoUrl && (
                  <div className="mt-2 p-2 border border-gray-100 rounded-lg inline-block">
                    <img src={settings.logoUrl} alt="Logo Preview" className="h-10 w-auto" referrerPolicy="no-referrer" />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">사이트 이름</label>
                <input 
                  type="text" 
                  value={settings.siteName} 
                  onChange={(e) => setSettings({...settings, siteName: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">메인 슬로건</label>
                <input 
                  type="text" 
                  value={settings.slogan} 
                  onChange={(e) => setSettings({...settings, slogan: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">포인트 컬러</label>
                <div className="flex items-center space-x-4">
                  <input 
                    type="color" 
                    value={settings.primaryColor} 
                    onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                    className="w-12 h-12 rounded-lg cursor-pointer border-none" 
                  />
                  <span className="text-sm font-mono">{settings.primaryColor}</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">연락처</label>
                <input 
                  type="text" 
                  value={settings.contactNumber} 
                  onChange={(e) => setSettings({...settings, contactNumber: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" 
                />
              </div>
              <button className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20">
                설정 저장하기
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SETTINGS);
  const [plans, setPlans] = useState<Plan[]>(INITIAL_PLANS);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);

  // Scroll to top on route change
  const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  };

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Admin Route */}
        <Route path="/admin" element={
          <AdminDashboard 
            settings={settings} setSettings={setSettings}
            plans={plans} setPlans={setPlans}
            posts={posts} setPosts={setPosts}
          />
        } />

        {/* Public Routes */}
        <Route path="*" element={
          <div className="min-h-screen flex flex-col">
            <Navbar settings={settings} />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home settings={settings} plans={plans} />} />
                <Route path="/guide" element={<GuidePage settings={settings} />} />
                <Route path="/plans" element={<PlansPage plans={plans} settings={settings} />} />
                <Route path="/support" element={<SupportPage posts={posts} settings={settings} />} />
              </Routes>
            </main>
            <Footer settings={settings} />
            
            {/* Floating Action Buttons */}
            <div className="fixed bottom-8 right-8 flex flex-col space-y-4 z-40">
              <a 
                href={settings.kakaoTalkUrl} 
                target="_blank" 
                rel="noreferrer"
                className="w-14 h-14 bg-[#FEE500] text-[#3C1E1E] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform overflow-hidden"
                title="카카오톡 상담"
              >
                <img 
                  src="https://i.ibb.co/wNp4H679/image.png" 
                  alt="KakaoTalk" 
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <a 
                href={`tel:${settings.contactNumber}`}
                className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                title="전화 상담"
              >
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
}
