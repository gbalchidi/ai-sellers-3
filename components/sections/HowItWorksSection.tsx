'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useInView } from 'react-intersection-observer'
import { SignupForm } from '@/components/SignupForm'

const HowItWorksSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true })
  const [isFormOpen, setIsFormOpen] = useState(false)

  const steps = [
    {
      number: '1',
      time: '1 мин',
      emoji: '🔑',
      title: 'Подключите WB API',
      description: 'Вставьте токен из личного кабинета WB. (Инструкция на одном экране)',
      details: []
    },
    {
      number: '2',
      time: '2 мин',
      emoji: '💰',
      title: 'Укажите себестоимость',
      description: 'Загрузите Excel или введите вручную. (Опционально: мы угадаем по категории)',
      details: []
    },
    {
      number: '3',
      time: '2 мин',
      emoji: '🎯',
      title: 'Установите правила',
      description: '"Отключать фразы с маржой ниже 5%" "Максимум 500₽/день на тест новых фраз"',
      details: []
    }
  ]


  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-2">
            3 простых шага. 5 минут настройки.
          </h2>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="p-3 sm:p-4 md:p-5 lg:p-6 h-full hover:shadow-lg transition-shadow">
                    <div className="text-center mb-2 sm:mb-3 md:mb-4">
                      <div className="text-3xl sm:text-4xl">
                        {step.emoji}
                      </div>
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1.5 sm:mb-2 text-center">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 text-center leading-snug">{step.description}</p>
                  </Card>
                </motion.div>
              ))}
          </div>

          {/* Final Result */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-8 sm:mt-10 md:mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-lg p-4 sm:p-6 md:p-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center mb-3 sm:mb-4">
                <div className="text-3xl sm:text-4xl md:text-5xl mr-3 sm:mr-4">🚀</div>
                <div className="text-left">
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 mb-0.5 sm:mb-1">
                    РЕЗУЛЬТАТ (24/7):
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-semibold text-slate-800">
                    AI работает 24/7
                  </p>
                </div>
              </div>
              <div className="text-xs sm:text-sm md:text-base text-slate-600 space-y-1 sm:space-y-1.5 md:space-y-2">
                <p>✓ Автоматическая оптимизация каждые 30 сек</p>
                <p>✓ Уведомления о находках</p>
                <p>✓ Экономия видна в первую неделю</p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-6 sm:mt-7 md:mt-8">
            <Button
              size="lg"
              className="text-sm sm:text-base md:text-lg px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6"
              onClick={() => {
                if (typeof window !== 'undefined' && window.analytics) {
                  window.analytics.track("How It Works CTA Clicked");
                }
                setIsFormOpen(true);
              }}
            >
              Начать бесплатно → 14 дней trial
            </Button>
          </div>
        </motion.div>
      </div>

      <SignupForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  )
}

export default HowItWorksSection