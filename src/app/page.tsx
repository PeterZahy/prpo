'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { useTheme } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Moon, Sun, Globe, Menu, X, ChevronDown, MessageCircle, Instagram, Facebook, Twitter, Mail } from 'lucide-react'
import CartoonAvatar from '@/components/CartoonAvatar'
import ProfilePhoto from '@/components/ProfilePhoto'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  const { language, setLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'gallery', 'packages', 'testimonials', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en')
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const navItems = ['home', 'about', 'gallery', 'packages', 'testimonials', 'contact']

  return (
    <div className="min-h-screen">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-violet/10 to-magenta/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-yellow/10 to-deep-blue/10 rounded-full blur-3xl"
        />
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-violet to-magenta rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 100, 0],
              y: [0, (Math.random() - 0.5) * 100, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold bg-gradient-to-r from-violet via-magenta to-yellow bg-clip-text text-transparent"
            >
              {t('heroTitle')}
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => scrollToSection(item === 'home' ? 'hero' : item)}
                  className={`relative px-2 py-1 font-medium transition-all duration-300 ${
                    activeSection === (item === 'home' ? 'hero' : item) 
                      ? 'text-primary' 
                      : 'text-foreground hover:text-primary'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t(item)}
                  {activeSection === (item === 'home' ? 'hero' : item) && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet to-magenta"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <span className="text-sm">EN</span>
                <Switch
                  checked={language === 'ar'}
                  onCheckedChange={toggleLanguage}
                  className="data-[state=checked]:bg-primary"
                />
                <span className="text-sm">AR</span>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full hover:scale-110 transition-transform"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-full hover:scale-110 transition-transform"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-4 w-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-4 pb-4 overflow-hidden"
              >
                <div className="flex flex-col space-y-2">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => scrollToSection(item === 'home' ? 'hero' : item)}
                      className={`text-left py-2 px-4 rounded-lg transition-all duration-300 ${
                        activeSection === (item === 'home' ? 'hero' : item)
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      {t(item)}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container mx-auto px-4 py-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-7xl font-bold mb-6"
              >
                <span className="bg-gradient-to-r from-violet via-magenta to-yellow bg-clip-text text-transparent animate-pulse-glow">
                  {t('heroTitle')}
                </span>
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-2xl md:text-3xl font-semibold mb-6 text-muted-foreground"
              >
                {t('heroSubtitle')}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg mb-8 text-muted-foreground max-w-lg mx-auto lg:mx-0"
              >
                {t('heroDescription')}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-violet to-magenta hover:from-violet/90 hover:to-magenta/90 text-white font-semibold px-8 py-3 rounded-full animate-glow shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={() => scrollToSection('gallery')}
                  >
                    {t('heroCta')}
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-3 rounded-full hover:shadow-lg transition-all duration-300"
                    onClick={() => scrollToSection('contact')}
                  >
                    {t('contact')}
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <ProfilePhoto />
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-muted-foreground cursor-pointer"
            onClick={() => scrollToSection('about')}
          >
            <ChevronDown className="h-8 w-8" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
              {t('aboutTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('aboutDescription')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-6">{t('skillsTitle')}</h3>
              <div className="grid grid-cols-2 gap-4">
                {['skillBranding', 'skillPrint', 'skillSocial', 'skillLogo'].map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group bg-card p-6 rounded-lg border border-border hover:border-primary transition-all duration-300 cursor-pointer hover:shadow-lg hover:scale-105"
                    whileHover={{ 
                      y: -5,
                      boxShadow: "0 20px 40px rgba(139, 92, 246, 0.2)"
                    }}
                  >
                    <motion.div 
                      className="text-3xl mb-2 group-hover:scale-110 transition-transform"
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                    >
                      {index === 0 ? '🎨' : index === 1 ? '🖨️' : index === 2 ? '📱' : '🏷️'}
                    </motion.div>
                    <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">{t(skill)}</h4>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full h-96 bg-gradient-to-br from-violet/20 via-magenta/20 to-yellow/20 rounded-2xl flex items-center justify-center cursor-pointer"
              >
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="text-6xl"
                >
                  🚀
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
              {t('galleryTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('gallerySubtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 50, rotateY: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer"
                whileHover={{ 
                  y: -15,
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(139, 92, 246, 0.3)"
                }}
              >
                <div className="aspect-square bg-gradient-to-br from-violet/20 to-magenta/20 flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    className="text-6xl"
                    whileHover={{ 
                      scale: 1.3, 
                      rotate: 15,
                      filter: "drop-shadow(0 10px 20px rgba(139, 92, 246, 0.4))"
                    }}
                    transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
                  >
                    {item === 1 ? '🎨' : item === 2 ? '🏷️' : item === 3 ? '📱' : item === 4 ? '🖼️' : item === 5 ? '✨' : '🎯'}
                  </motion.div>
                  {/* Animated background effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/0 to-black/20"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  {/* Floating particles */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-60"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0.6, 1, 0.6],
                        scale: [1, 1.5, 1],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {language === 'en' ? `Design Project ${item}` : `مشروع تصميم ${item}`}
                  </h3>
                  <p className="text-muted-foreground">
                    {language === 'en' ? 'Creative design solution' : 'حل تصميم إبداعي'}
                  </p>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6"
                >
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <h3 className="text-xl font-semibold mb-2">
                      {language === 'en' ? `Design Project ${item}` : `مشروع تصميم ${item}`}
                    </h3>
                    <p className="text-sm opacity-90">
                      {language === 'en' ? 'Click to view details' : 'انقر لعرض التفاصيل'}
                    </p>
                    <motion.div
                      className="mt-3 inline-flex items-center space-x-2 text-sm"
                      whileHover={{ x: 5 }}
                    >
                      <span>View Project</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
              {t('packagesTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('packagesSubtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {['starter', 'growth', 'business'].map((packageType, index) => (
              <motion.div
                key={packageType}
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                className={`relative bg-card rounded-2xl border-2 p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                  packageType === 'growth' ? 'border-primary scale-105' : 'border-border'
                }`}
                whileHover={{ 
                  y: -15,
                  scale: packageType === 'growth' ? 1.08 : 1.05,
                  rotateY: packageType === 'growth' ? 5 : 0,
                  boxShadow: "0 30px 60px rgba(139, 92, 246, 0.4)"
                }}
              >
                {packageType === 'growth' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-violet to-magenta text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg"
                  >
                    {language === 'en' ? 'Popular' : 'الأكثر شعبية'}
                  </motion.div>
                )}
                
                <motion.h3 
                  className="text-2xl font-bold mb-4 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  {t(`${packageType}Package`)}
                </motion.h3>
                
                <motion.div 
                  className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent"
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                >
                  {t(`${packageType}Price`)}
                </motion.div>
                
                <ul className="space-y-3 mb-8">
                  {t(`${packageType}Features`).map((feature: string, featureIndex: number) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-2 group"
                      whileHover={{ x: 5 }}
                    >
                      <motion.div
                        className="w-2 h-2 bg-gradient-to-r from-violet to-magenta rounded-full"
                        animate={{ 
                          scale: [1, 1.3, 1],
                          opacity: [0.8, 1, 0.8]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          delay: featureIndex * 0.2
                        }}
                      />
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{feature.trim()}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <Button
                    className={`w-full py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden ${
                      packageType === 'growth' 
                        ? 'bg-gradient-to-r from-violet to-magenta hover:from-violet/90 hover:to-magenta/90 text-white' 
                        : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    }`}
                  >
                    <span className="relative z-10">
                      {language === 'en' ? 'Get Started' : 'ابدأ الآن'}
                    </span>
                    {/* Animated background effect */}
                    <motion.div
                      className="absolute inset-0 bg-white opacity-0"
                      whileHover={{ opacity: 0.2 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Button>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
              {t('testimonialsTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('testimonialsSubtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 50, rotateZ: 5 }}
                whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-2xl border border-border hover:border-primary transition-all duration-300 cursor-pointer group relative overflow-hidden"
                whileHover={{ 
                  y: -15,
                  scale: 1.05,
                  rotateZ: 2,
                  boxShadow: "0 25px 50px rgba(139, 92, 246, 0.3)"
                }}
              >
                <div className="flex items-center mb-4">
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-violet to-magenta rounded-full flex items-center justify-center text-white font-bold"
                    whileHover={{ 
                      scale: 1.2, 
                      rotate: 360,
                      boxShadow: "0 10px 20px rgba(139, 92, 246, 0.5)"
                    }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 300 }}
                  >
                    {item}
                  </motion.div>
                  <div className="ml-4">
                    <h4 className="font-semibold group-hover:text-primary transition-colors">
                      {language === 'en' ? `Client ${item}` : `عميل ${item}`}
                    </h4>
                    <motion.div 
                      className="text-yellow-400"
                      animate={{ 
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.3
                      }}
                    >
                      {'★'.repeat(5)}
                    </motion.div>
                  </div>
                </div>
                <motion.p 
                  className="text-muted-foreground italic group-hover:text-foreground transition-colors"
                  whileHover={{ 
                    scale: 1.02,
                  }}
                >
                  {language === 'en' 
                    ? `Amazing work! Peter Designs delivered exceptional designs that exceeded our expectations. Highly professional and creative.`
                    : `عمل رائع! قام بيتر ديزاينز بتقديم تصاميم استثنائية تجاوزت توقعاتنا. محترف للغاية ومبدع.`
                  }
                </motion.p>
                
                {/* Animated quote marks */}
                <motion.div
                  className="absolute top-4 right-4 text-4xl text-violet/20"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  "
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-muted-foreground">
              © 2023 {t('heroTitle')}. {t('allRightsReserved')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}