'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { XCircle, TrendingDown, Calculator, Clock, Eye, AlertTriangle } from 'lucide-react'
import { Card } from '@/components/ui/card'

const problems = [
  {
    icon: Eye,
    title: 'Не видите реальную маржинальность',
    description: 'ДРР показывает только расходы на рекламу, но не учитывает комиссии, логистику, возвраты',
    color: 'text-red-600'
  },
  {
    icon: TrendingDown,
    title: '20-40% бюджета уходит в минус',
    description: 'Убыточные фразы съедают прибыль от эффективных, а вы об этом не знаете',
    color: 'text-orange-600'
  },
  {
    icon: Calculator,
    title: 'Комиссии достигли 50% от цены',
    description: 'С 2020 года комиссии выросли в 3 раза, плюс скрытые расходы на хранение и логистику',
    color: 'text-yellow-600'
  },
  {
    icon: Clock,
    title: '10+ часов в неделю на аналитику',
    description: 'Ручной сбор данных из разных отчетов, Excel-таблицы, постоянные ошибки в расчетах',
    color: 'text-purple-600'
  },
  {
    icon: AlertTriangle,
    title: 'Решения принимаются вслепую',
    description: 'Без понимания реальной экономики каждой фразы невозможно масштабироваться',
    color: 'text-indigo-600'
  }
]

export default function ProblemSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Знакомые{' '}
            <span className="text-red-600">проблемы</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Каждый день вы теряете от 50 до 200 тысяч рублей из-за неэффективной рекламы
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {problems.map((problem, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-l-4 border-l-red-500 hover:border-l-red-600">
                <div className="flex items-start gap-4">
                  <problem.icon className={`w-8 h-8 ${problem.color} flex-shrink-0`} />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-gray-900">
                      {problem.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* Цена ошибки */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-3">
            <Card className="p-8 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200">
              <div className="text-center">
                <XCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Цена ошибки: от 600 000 ₽ в год
                </h3>
                <p className="text-gray-700 max-w-2xl mx-auto">
                  Это средние потери селлера с оборотом 5-10 млн/месяц из-за неоптимальных рекламных кампаний.
                  С нашей платформой вы сократите эти потери на 70-80%.
                </p>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}