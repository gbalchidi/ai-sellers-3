'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  BarChart3,
  Brain,
  Target,
  Zap,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const solutions = [
  {
    icon: BarChart3,
    title: 'Сквозная аналитика',
    subtitle: 'Полная воронка от клика до выкупа',
    description: 'Видите реальную маржинальность каждой фразы с учетом всех расходов: реклама, комиссии, логистика, возвраты',
    features: [
      'Учет всех скрытых комиссий',
      'Расчет реальной себестоимости',
      'Анализ возвратов по фразам'
    ],
    color: 'from-blue-500 to-indigo-600'
  },
  {
    icon: Brain,
    title: 'AI-оптимизация',
    subtitle: 'Автоматическое управление ставками',
    description: 'Искусственный интеллект анализирует 50+ параметров и автоматически корректирует ставки для максимизации прибыли',
    features: [
      'Предсказание эффективности',
      'Автоотключение убыточных фраз',
      'Умное распределение бюджета'
    ],
    color: 'from-purple-500 to-pink-600'
  },
  {
    icon: Target,
    title: 'Умная сегментация',
    subtitle: 'Группировка по маржинальности',
    description: 'Автоматическая классификация товаров и фраз по уровню прибыльности с рекомендациями по оптимизации',
    features: [
      'Сегментация по ABC-анализу',
      'Выявление точек роста',
      'Приоритизация задач'
    ],
    color: 'from-green-500 to-teal-600'
  },
  {
    icon: Zap,
    title: 'Массовые операции',
    subtitle: 'Управление 100+ кампаниями одним кликом',
    description: 'Изменяйте ставки, паузьте кампании, добавляйте минус-слова для сотен товаров одновременно',
    features: [
      'Bulk-редактирование ставок',
      'Шаблоны для автоматизации',
      'API-интеграции'
    ],
    color: 'from-orange-500 to-red-600'
  }
]

export default function SolutionSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  return (
    <section ref={ref} id="solution" className="py-20 bg-gradient-to-b from-white to-indigo-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            Решение
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Первая AI-платформа с расчетом{' '}
            <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              реальной маржи
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Полная юнит-экономика каждой рекламной фразы + автоматизация рутины
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {solutions.map((solution, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 border-t-4 border-t-indigo-500 relative overflow-hidden group">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                <div className="relative">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${solution.color} text-white`}>
                      <solution.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {solution.title}
                      </h3>
                      <p className="text-sm font-medium text-gray-500">
                        {solution.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {solution.description}
                  </p>

                  <div className="space-y-2">
                    {solution.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Result Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">
                Результат = Прозрачность + Автоматизация
              </h3>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div>
                  <div className="text-3xl font-bold mb-2">-30%</div>
                  <p className="text-indigo-100">Снижение ДРР</p>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">+25%</div>
                  <p className="text-indigo-100">Рост маржинальности</p>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">8ч</div>
                  <p className="text-indigo-100">Экономия в неделю</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}