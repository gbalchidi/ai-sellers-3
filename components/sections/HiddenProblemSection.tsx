'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { AlertCircle, Clock, TrendingDown } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const HiddenProblemSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-3 sm:mb-4 px-2">
            Вы теряете тысячи рублей каждый день.
            <br />
            И даже не знаете об этом.
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center text-slate-600 mb-8 sm:mb-12 md:mb-16 px-2">
            Все существующие биддеры оптимизируют ДРР (долю рекламных расходов).
            <br className="hidden sm:block" />
            Но ДРР не показывает реальную прибыль.
          </p>

          {/* 3 Columns of Problems */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
            {/* Column 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-4 sm:p-5 md:p-6 h-full flex flex-col">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">❌</div>
                <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3">Фраза A: ДРР 15%</h3>
                <p className="text-green-600 font-semibold text-sm sm:text-base mb-3 sm:mb-4">Выглядит отлично!</p>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-600 mb-3 sm:mb-4 flex-grow">
                  <p>Но после учета:</p>
                  <p>• Комиссии WB: -50%</p>
                  <p>• Логистики: -5%</p>
                  <p>• Возвратов: -12%</p>
                </div>
                <div className="bg-red-50 p-2.5 sm:p-3 rounded-lg text-center mt-auto">
                  <p className="font-bold text-red-600 text-sm sm:text-base">ИТОГО: Маржа -2% 💸</p>
                  <p className="text-xs sm:text-sm text-red-700 mt-1">Вы на самом деле теряете деньги!</p>
                </div>
              </Card>
            </motion.div>

            {/* Column 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-4 sm:p-5 md:p-6 h-full flex flex-col">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4"><Clock className="w-10 h-10 sm:w-12 sm:h-12 text-orange-500" /></div>
                <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3">10-15 часов в неделю</h3>
                <p className="text-slate-700 text-sm sm:text-base mb-3 sm:mb-4">на ручную оптимизацию</p>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-600 mb-3 sm:mb-4 flex-grow">
                  <p>Это 200,000₽/мес,</p>
                  <p>если считать ваше время</p>
                  <p>по 5,000₽/час.</p>
                </div>
                <div className="bg-orange-50 p-2.5 sm:p-3 rounded-lg text-center mt-auto">
                  <p className="text-xs sm:text-sm text-orange-700">А результат всё равно</p>
                  <p className="text-xs sm:text-sm text-orange-700 font-semibold">неидеальный.</p>
                </div>
              </Card>
            </motion.div>

            {/* Column 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-4 sm:p-5 md:p-6 h-full flex flex-col">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4"><TrendingDown className="w-10 h-10 sm:w-12 sm:h-12 text-blue-500" /></div>
                <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3">Данные разбросаны</h3>
                <p className="text-slate-700 text-sm sm:text-base mb-3 sm:mb-4">по 5 разным отчетам WB</p>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-600 mb-3 sm:mb-4 flex-grow">
                  <p>Невозможно свести</p>
                  <p>в единую картину.</p>
                </div>
                <div className="bg-blue-50 p-2.5 sm:p-3 rounded-lg text-center mt-auto">
                  <p className="text-xs sm:text-sm text-blue-700 font-semibold">Вы принимаете решения</p>
                  <p className="text-xs sm:text-sm text-blue-700">вслепую.</p>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Bottom Line */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 sm:p-6 md:p-8 rounded-xl border-2 border-red-200">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-center font-bold text-slate-800 mb-2">
              Средний селлер с бюджетом 200K₽/мес
              <br className="hidden sm:block" />
              теряет 40,000₽ на неэффективных фразах.
            </p>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-bold text-red-600">
              Это 480,000₽ в год.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HiddenProblemSection