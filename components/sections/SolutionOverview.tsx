'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useInView } from 'react-intersection-observer'
import { SignupForm } from '@/components/SignupForm'

const SolutionOverview = () => {
  const { ref, inView } = useInView({ triggerOnce: true })
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16 px-2">
            Наш AI-агент считает реальную маржу
            <br className="hidden sm:block" />
            по каждой фразе. И оптимизирует автоматически.
          </h2>

          {/* Split Screen */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
            {/* LEFT: До */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-4 sm:p-6 md:p-8 h-full bg-red-50 border-red-200">
                <div className="text-center mb-4 sm:mb-5 md:mb-6">
                  <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">😰</div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-red-900 mb-3 sm:mb-4">Вы сейчас:</h3>
                </div>

                <div className="space-y-2 sm:space-y-2.5 md:space-y-3 text-slate-700 text-sm sm:text-base">
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-red-600 font-bold text-lg sm:text-xl">❌</span>
                    <p>Вручную собираете данные из 5 отчетов</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-red-600 font-bold text-lg sm:text-xl">❌</span>
                    <p>Считаете маржу в Excel (с ошибками)</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-red-600 font-bold text-lg sm:text-xl">❌</span>
                    <p>Меняете ставки каждый день</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-red-600 font-bold text-lg sm:text-xl">❌</span>
                    <p>Не успеваете за 50+ кампаниями</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-red-600 font-bold text-lg sm:text-xl">❌</span>
                    <p>Не видите полную картину</p>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5 md:mt-6 p-3 sm:p-3.5 md:p-4 bg-red-100 rounded-lg text-center">
                  <p className="font-bold text-red-900 text-sm sm:text-base">Результат:</p>
                  <p className="text-red-700 text-sm sm:text-base">40% бюджета тратится впустую</p>
                </div>
              </Card>
            </motion.div>

            {/* RIGHT: После */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-4 sm:p-6 md:p-8 h-full bg-green-50 border-green-200">
                <div className="text-center mb-4 sm:mb-5 md:mb-6">
                  <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">🤖</div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-green-900 mb-3 sm:mb-4">С AI-агентом:</h3>
                </div>

                <div className="space-y-2 sm:space-y-2.5 md:space-y-3 text-slate-700 text-sm sm:text-base">
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-green-600 font-bold text-lg sm:text-xl">✅</span>
                    <p>Все данные собраны автоматически</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-green-600 font-bold text-lg sm:text-xl">✅</span>
                    <p>Реальная маржа рассчитана за секунды</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-green-600 font-bold text-lg sm:text-xl">✅</span>
                    <p>Ставки обновляются каждые 30 секунд</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-green-600 font-bold text-lg sm:text-xl">✅</span>
                    <p>Убыточные фразы отключены</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <span className="text-green-600 font-bold text-lg sm:text-xl">✅</span>
                    <p>Бюджет на прибыльных фразах</p>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5 md:mt-6 p-3 sm:p-3.5 md:p-4 bg-green-100 rounded-lg text-center">
                  <p className="font-bold text-green-900 text-sm sm:text-base">Результат:</p>
                  <p className="text-green-700 text-sm sm:text-base">+25% прибыль с той же рекламы</p>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <Button
              size="lg"
              className="text-sm sm:text-base md:text-lg px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6"
              onClick={() => {
                if (typeof window !== 'undefined' && window.analytics) {
                  window.analytics.track("Solution Overview CTA Clicked");
                }
                setIsFormOpen(true);
              }}
            >
              Попробовать бесплатно 14 дней →
            </Button>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 sm:mt-3">
              Без карты. Настройка 5 минут.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <SignupForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  )
}

export default SolutionOverview
