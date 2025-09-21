'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MessageCircle, Facebook, Mail, CheckCircle, Shield, Send } from 'lucide-react'

export default function ContactSection() {
  const { language, t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 5000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const subjects = {
    en: [
      'General Inquiry',
      'Design Project',
      'Brand Identity',
      'Print Design',
      'Social Media Design',
      'Logo Design',
      'Other'
    ],
    ar: [
      'استفسار عام',
      'مشروع تصميم',
      'هوية بصرية',
      'تصميم طباعي',
      'تصميم وسائل التواصل',
      'تصميم شعارات',
      'أخرى'
    ]
  }

  const testimonial = {
    en: "Working with Peter Designs was an absolute pleasure! The communication was smooth and the results exceeded our expectations.",
    ar: "العمل مع بيتر ديزاينز كان متعة مطلقة! التواصل كان سلساً والنتائج تجاوزت توقعاتنا."
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center p-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-white" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent"
        >
          {language === 'en' ? 'Thank You!' : 'شكراً لك!'}
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-muted-foreground mb-8"
        >
          {language === 'en' 
            ? 'Your message has been sent successfully. I\'ll get back to you soon!' 
            : 'تم إرسال رسالتك بنجاح. سأعود إليك قريباً!'
          }
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            onClick={() => setIsSubmitted(false)}
            className="bg-gradient-to-r from-violet to-magenta hover:from-violet/90 hover:to-magenta/90 text-white"
          >
            {language === 'en' ? 'Send Another Message' : 'إرسال رسالة أخرى'}
          </Button>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <section id="contact" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ 
            y: [0, -30, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className={`absolute top-10 ${language === 'ar' ? 'left-10' : 'right-10'} w-32 h-32 bg-gradient-to-r from-violet/20 to-magenta/20 rounded-full blur-2xl`}
        />
        <motion.div
          animate={{ 
            y: [0, 30, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className={`absolute bottom-10 ${language === 'ar' ? 'right-10' : 'left-10'} w-40 h-40 bg-gradient-to-r from-yellow/20 to-deep-blue/20 rounded-full blur-2xl`}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet via-magenta to-yellow bg-clip-text text-transparent"
            >
              {language === 'en' ? "Let's bring your ideas to life!" : "خلينا نحقق أفكارك معًا!"}
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            >
              {language === 'en' 
                ? "Your message is important to me and I'll get back to you as quickly as possible. Let's create something amazing together!"
                : "رسالتك مهمة بالنسبة لي وسأعود إليك في أسرع وقت ممكن. لنخلق شيئاً رائعاً معاً!"
              }
            </motion.p>

            {/* Decorative Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="text-6xl"
                >
                  💬
                </motion.div>
                {/* Chat bubbles */}
                <motion.div
                  animate={{ 
                    y: [0, -15, 0],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  className={`absolute -top-4 ${language === 'ar' ? '-left-4' : '-right-4'} text-2xl`}
                >
                  💭
                </motion.div>
                <motion.div
                  animate={{ 
                    y: [0, -12, 0],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ 
                    duration: 3.5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className={`absolute -bottom-2 ${language === 'ar' ? '-right-6' : '-left-6'} text-xl`}
                >
                  💬
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="bg-card rounded-2xl p-8 border border-border shadow-xl relative overflow-hidden"
                whileHover={{ 
                  boxShadow: "0 25px 50px rgba(139, 92, 246, 0.2)"
                }}
              >
                {/* Form background decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet/5 via-magenta/5 to-yellow/5 opacity-50"></div>
                
                <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      {language === 'en' ? 'Name *' : 'الاسم *'}
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder={language === 'en' ? 'Your full name' : 'اسمك الكامل'}
                      className="bg-background/80 backdrop-blur border-border focus:border-primary transition-all duration-300 rounded-lg"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      {language === 'en' ? 'Email *' : 'البريد الإلكتروني *'}
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder={language === 'en' ? 'your@email.com' : 'بريدك@الإلكتروني.com'}
                      className="bg-background/80 backdrop-blur border-border focus:border-primary transition-all duration-300 rounded-lg"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      {language === 'en' ? 'Subject' : 'الموضوع'}
                    </label>
                    <Select onValueChange={(value) => handleInputChange('subject', value)}>
                      <SelectTrigger className="bg-background/80 backdrop-blur border-border focus:border-primary transition-all duration-300 rounded-lg">
                        <SelectValue placeholder={language === 'en' ? 'Select a subject' : 'اختر موضوعاً'} />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects[language].map((subject, index) => (
                          <SelectItem key={index} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      {language === 'en' ? 'Message *' : 'الرسالة *'}
                    </label>
                    <Textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder={language === 'en' 
                        ? 'Tell me about your project, ideas, or any questions you have...'
                        : 'أخبرني عن مشروعك، أفكارك، أو أي أسئلة لديك...'
                      }
                      className="bg-background/80 backdrop-blur border-border focus:border-primary transition-all duration-300 rounded-lg resize-none"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-2 text-sm text-muted-foreground"
                  >
                    <Shield className="w-4 h-4" />
                    <span>{language === 'en' ? 'Your information is always kept confidential.' : 'معلوماتك تبقى دائماً سرية.'}</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-violet to-magenta hover:from-violet/90 hover:to-magenta/90 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center justify-center space-x-2">
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            >
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                            </motion.div>
                            <span>{language === 'en' ? 'Sending...' : 'جاري الإرسال...'}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            <span>{language === 'en' ? 'Send Message' : 'إرسال الرسالة'}</span>
                          </>
                        )}
                      </span>
                      {/* Animated background effect */}
                      <motion.div
                        className="absolute inset-0 bg-white opacity-0"
                        whileHover={{ opacity: 0.2 }}
                        transition={{ duration: 0.3 }}
                      />
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </motion.div>

            {/* Contact Info & Testimonial */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Alternative Contact Methods */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">
                  {language === 'en' ? 'Get in Touch Directly' : 'تواصل معي مباشرة'}
                </h3>
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-start space-x-3 border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 group"
                      onClick={() => window.open('https://wa.me/201026674004', '_blank')}
                    >
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          ease: "easeInOut" 
                        }}
                      >
                        <MessageCircle className="h-5 w-5" />
                      </motion.div>
                      <div className="text-left">
                        <div className="font-semibold">{language === 'en' ? 'WhatsApp' : 'واتساب'}</div>
                        <div className="text-sm opacity-75">01026674004</div>
                      </div>
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-start space-x-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 group"
                      onClick={() => window.open('https://www.facebook.com/profile.php?id=100008342799060', '_blank')}
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{ 
                          duration: 3, 
                          repeat: Infinity, 
                          ease: "easeInOut" 
                        }}
                      >
                        <Facebook className="h-5 w-5" />
                      </motion.div>
                      <div className={`text-${language === 'ar' ? 'right' : 'left'}`}>
                        <div className="font-semibold">Facebook</div>
                        <div className="text-sm opacity-75">{language === 'en' ? 'Message me' : 'راسلني'}</div>
                      </div>
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-start space-x-3 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
                    >
                      <motion.div
                        animate={{ 
                          y: [0, -3, 0],
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          ease: "easeInOut" 
                        }}
                      >
                        <Mail className="h-5 w-5" />
                      </motion.div>
                      <div className={`text-${language === 'ar' ? 'right' : 'left'}`}>
                        <div className="font-semibold">{language === 'en' ? 'Email' : 'بريد إلكتروني'}</div>
                        <div className="text-sm opacity-75">hello@peterdesigns.com</div>
                      </div>
                    </Button>
                  </motion.div>
                </div>
              </div>

              {/* Testimonial */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border relative overflow-hidden"
              >
                <div className={`absolute top-0 ${language === 'ar' ? 'right-0' : 'left-0'} w-full h-1 bg-gradient-to-r ${language === 'ar' ? 'from-yellow via-magenta to-violet' : 'from-violet via-magenta to-yellow'}`}></div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet to-magenta rounded-full flex items-center justify-center text-white font-bold">
                      ★
                    </div>
                  </div>
                  <div>
                    <blockquote className="text-muted-foreground italic">
                      "{testimonial[language]}"
                    </blockquote>
                    <div className="mt-2 text-sm text-muted-foreground">
                      {language === 'en' ? 'Happy Client' : 'عميل سعيد'}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Mini Logo Reel */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h4 className="text-sm font-semibold text-muted-foreground mb-4">
                  {language === 'en' ? 'Trusted by Creative Minds' : 'موثوق من قبل العقول الإبداعية'}
                </h4>
                <div className="flex justify-center space-x-6 opacity-60">
                  {['🎨', '🏆', '💡', '🚀', '⭐', '🎯'].map((icon, index) => (
                    <motion.div
                      key={index}
                      animate={{ 
                        y: [0, -5, 0],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.2
                      }}
                      className="text-2xl"
                    >
                      {icon}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}