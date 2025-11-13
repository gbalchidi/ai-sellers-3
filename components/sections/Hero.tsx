'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Image from 'next/image'
import { SignupForm } from '@/components/SignupForm'

const Hero = () => {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <>
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">

          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <div className="inline-block mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
                🔥 Открыт ранний доступ для 100 селлеров
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3 sm:mb-4 md:mb-6 px-2">
              Зарабатывай на 25% больше{" "}
              <br className="hidden sm:block" />
              с той же рекламой на Wildberries
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-3 sm:mb-4 md:mb-6 px-2">
              AI-агент находит убыточные фразы и автоматически перераспределяет бюджет на прибыльные.
              Без Excel. Без аналитиков. Без головной боли.
            </p>

            {/* Social Proof */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center gap-2 text-sm sm:text-base">
                <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
                <span className="text-slate-700 font-medium">4.9/5 от 127 бета-тестеров</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mb-4 sm:mb-6 md:mb-8 px-2">
              <Button
                size="lg"
                className="text-sm sm:text-base md:text-lg px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
                onClick={() => {
                  if (typeof window !== 'undefined' && window.analytics) {
                    window.analytics.track("CTA Clicked", {
                      location: "hero",
                      cta_text: "Попасть в число первых 100"
                    });
                  }
                  setIsFormOpen(true);
                }}
              >
                ✉️ Попасть в число первых 100
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Работает с WB API</span>
              </div>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Настройка за 5 минут</span>
              </div>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Первые 14 дней бесплатно</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-6 sm:mt-8 lg:mt-0"
          >
            <div className="bg-white rounded-lg shadow-2xl p-3 sm:p-4 md:p-6">
              <div className="bg-slate-50 rounded-lg p-2.5 sm:p-3 md:p-4">
                <div className="text-center mb-3 sm:mb-4">
                  <p className="text-xs sm:text-sm font-semibold text-slate-600">Фраза: "платье летнее"</p>
                  <div className="mt-2 sm:mt-3 md:mt-4 space-y-1.5 sm:space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] sm:text-xs md:text-sm text-slate-600">ДРР:</span>
                      <span className="text-sm sm:text-base md:text-lg font-bold text-green-600">15% ✓</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] sm:text-xs md:text-sm text-slate-600">% выкупа:</span>
                      <span className="text-sm sm:text-base md:text-lg font-bold text-red-600">40% 🔴</span>
                    </div>
                    <div className="h-px bg-slate-300 my-1.5 sm:my-2"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] sm:text-xs md:text-sm font-semibold text-slate-600">Реальная маржа:</span>
                      <span className="text-base sm:text-lg md:text-xl font-bold text-red-600">-8% (УБЫТОК!)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating annotation */}
              <div className="absolute -top-3 sm:-top-4 md:-top-6 -right-2 sm:-right-4 md:-right-6 bg-white p-2 sm:p-3 md:p-4 rounded-lg shadow-lg border-2 border-red-500 max-w-[160px] sm:max-w-[200px] md:max-w-none">
                <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-red-600">
                  🔴 43 убыточные фразы найдены!
                </p>
                <p className="text-[9px] sm:text-[10px] md:text-xs text-slate-600">
                  Потенциальная экономия: 23,340₽/мес
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <SignupForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  )
}

export default Hero