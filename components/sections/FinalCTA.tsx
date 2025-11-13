'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Check, ArrowRight } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { SignupForm } from '@/components/SignupForm'

const FinalCTA = () => {
  const { ref, inView } = useInView({ triggerOnce: true })
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-24 bg-gradient-to-r from-purple-600 to-blue-600">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white">
            Перестаньте терять деньги на неэффективной рекламе
          </h2>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10">
            Присоединяйтесь к 127 селлерам, которые уже<br className="hidden sm:block" />
            экономят в среднем 120,000₽ каждый месяц
          </p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="mb-6 sm:mb-8"
          >
            <Button
              size="lg"
              className="text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-7 bg-white text-purple-700 hover:bg-gray-100 shadow-2xl hover:shadow-3xl transition-all font-bold"
              onClick={() => {
                if (typeof window !== 'undefined' && window.analytics) {
                  window.analytics.track("Final CTA Clicked");
                }
                setIsFormOpen(true);
              }}
            >
              ✉️ ПОПАСТЬ В ЧИСЛО ПЕРВЫХ 100 →
            </Button>
          </motion.div>

          {/* Trust badges below button */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 text-xs sm:text-sm text-white/90">
            <p>✓ Настройка 5 минут</p>
            <p>✓ Первые 14 дней бесплатно</p>
            <p>✓ Без карты</p>
            <p>✓ Отмена в любой момент</p>
          </div>

          {/* Trust line */}
          <div className="text-xs sm:text-sm text-white/80">
            <p>🔒 Безопасно. Официальное API WB.</p>
            <p>Ваши данные под защитой.</p>
          </div>
        </motion.div>
      </div>

      <SignupForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  )
}

export default FinalCTA