'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    gallery: 'Gallery',
    packages: 'Packages',
    testimonials: 'Testimonials',
    contact: 'Contact',
    
    // Hero Section
    heroTitle: 'Peter Designs',
    heroSubtitle: 'Creative Graphic Designer',
    heroDescription: 'Transforming ideas into stunning visual experiences since 2023',
    heroCta: 'View My Work',
    
    // About Section
    aboutTitle: 'About Me',
    aboutDescription: 'I specialize in social media, logo, and print design for Egyptian and Arab audiences. Known for creativity, attention to detail, and fast turnaround times. Since 2023, I have been helping businesses and individuals bring their creative visions to life through innovative design solutions.',
    skillsTitle: 'My Services',
    skillBranding: 'Brand Identity',
    skillPrint: 'Print Design',
    skillSocial: 'Social Media Design',
    skillLogo: 'Logo Design',
    
    // Gallery Section
    galleryTitle: 'My Portfolio',
    gallerySubtitle: 'Showcasing creativity across various design mediums',
    
    // Packages Section
    packagesTitle: 'Design Packages',
    packagesSubtitle: 'Choose the perfect package for your design needs',
    starterPackage: 'Starter Package',
    starterPrice: '$299/month',
    starterFeatures: [
      '5 designs per month',
      'Basic branding elements',
      'Social media posts',
      'Email support',
      '2 revisions per design'
    ],
    growthPackage: 'Growth Package',
    growthPrice: '$599/month',
    growthFeatures: [
      '15 designs per month',
      'Complete brand identity',
      'Print design materials',
      'Priority support',
      '1 consultation per month',
      '5 revisions per design'
    ],
    businessPackage: 'Business Package',
    businessPrice: '$999/month',
    businessFeatures: [
      'Unlimited designs',
      'Full branding strategy',
      'Print & digital materials',
      '24/7 support',
      'Weekly consultations',
      'Source files included',
      'Unlimited revisions'
    ],
    
    // Testimonials Section
    testimonialsTitle: 'Client Testimonials',
    testimonialsSubtitle: 'What my clients say about my work',
    
    // Contact Section
    contactTitle: 'Contact Me',
    contactSubtitle: 'Let\'s create something amazing together',
    contactName: 'Your Name',
    contactEmail: 'Your Email',
    contactMessage: 'Your Message',
    contactSend: 'Send Message',
    contactWhatsapp: 'Chat on WhatsApp',
    
    // Footer
    allRightsReserved: 'All Rights Reserved',
    followUs: 'Follow Me'
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    about: 'نبذة عنا',
    gallery: 'معرض الأعمال',
    packages: 'الباقات',
    testimonials: 'آراء العملاء',
    contact: 'اتصل بنا',
    
    // Hero Section
    heroTitle: 'بيتر ديزاينز',
    heroSubtitle: 'مصمم جرافيك مبدع',
    heroDescription: 'تحويل الأفكار إلى تجارب بصرية مذهلة منذ 2023',
    heroCta: 'شاهد أعمالي',
    
    // About Section
    aboutTitle: 'نبذة عني',
    aboutDescription: 'أنا متخصص في تصميم وسائل التواصل الاجتماعي والشعارات والمطبوعات للجمهور المصري والعربي. معروف بالإبداع والاهتمام بالتفاصيل وسرعة التسليم. منذ عام 2023، وأنا أساعد الشركات والأفراد في تحقيق رؤاهم الإبداعية من خلال حلول التصميم المبتكرة.',
    skillsTitle: 'خدماتي',
    skillBranding: 'الهوية البصرية',
    skillPrint: 'الطباعة',
    skillSocial: 'تصميم وسائل التواصل',
    skillLogo: 'تصميم الشعارات',
    
    // Gallery Section
    galleryTitle: 'معرض أعمالي',
    gallerySubtitle: 'عرض الإبداع عبر مختلف وسائل التصميم',
    
    // Packages Section
    packagesTitle: 'باقات التصميم',
    packagesSubtitle: 'اختر الباقة المثالية لاحتياجات التصميم الخاصة بك',
    starterPackage: 'باقة المبتدئين',
    starterPrice: '$299/شهر',
    starterFeatures: [
      '5 تصاميم شهرياً',
      'عناصر العلامة التجارية الأساسية',
      'منشورات وسائل التواصل',
      'دعم عبر البريد الإلكتروني',
      'تعديلان لكل تصميم'
    ],
    growthPackage: 'باقة النمو',
    growthPrice: '$599/شهر',
    growthFeatures: [
      '15 تصميماً شهرياً',
      'هوية بصرية كاملة',
      'مواد طباعية',
      'دعم م prioritized',
      'استشارة واحدة شهرياً',
      '5 تعديلات لكل تصميم'
    ],
    businessPackage: 'باقة الأعمال',
    businessPrice: '$999/شهر',
    businessFeatures: [
      'تصاميم غير محدودة',
      'استراتيجية علامة تجارية كاملة',
      'مواد طباعية ورقمية',
      'دعم على مدار الساعة',
      'استشارات أسبوعية',
      'ملفات المصدر مشمولة',
      'تعديلات غير محدودة'
    ],
    
    // Testimonials Section
    testimonialsTitle: 'آراء العملاء',
    testimonialsSubtitle: 'ماذا يقول عملائي عن عملي',
    
    // Contact Section
    contactTitle: 'تواصل معي',
    contactSubtitle: 'لنخلق شيئاً رائعاً معاً',
    contactName: 'اسمك',
    contactEmail: 'بريدك الإلكتروني',
    contactMessage: 'رسالتك',
    contactSend: 'إرسال الرسالة',
    contactWhatsapp: 'دردشة على واتساب',
    
    // Footer
    allRightsReserved: 'جميع الحقوق محفوظة',
    followUs: 'تابعني'
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    // Update HTML lang and dir attributes
    const html = document.documentElement
    html.lang = language
    html.dir = language === 'ar' ? 'rtl' : 'ltr'
    
    // Store language preference
    localStorage.setItem('language', language)
  }, [language])

  useEffect(() => {
    // Load language preference from localStorage on mount
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      setLanguage(savedLanguage)
    }
  }, [])

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}