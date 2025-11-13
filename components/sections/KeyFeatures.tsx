'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { useInView } from 'react-intersection-observer'
import {
  Calculator,
  Bot,
  MessageSquare,
  BarChart3,
  Bell,
  Sliders
} from 'lucide-react'

const KeyFeatures = () => {
  const { ref, inView } = useInView({ triggerOnce: true })

  const features = [
    {
      icon: Calculator,
      title: 'Расчет реальной маржинальности',
      description: 'Не просто ДРР. Полная формула прибыли:\nВыручка - Реклама - Себестоимость - Комиссия WB - Логистика - Возвраты = Реальная маржа',
      color: 'purple'
    },
    {
      icon: Bot,
      title: 'Автобиддер на основе маржи',
      description: 'Повышает ставки на прибыльных фразах. Снижает на убыточных. Отключает мусор. Обновление каждые 30 секунд.',
      color: 'blue'
    },
    {
      icon: MessageSquare,
      title: 'AI-чат для управления',
      description: '"Покажи фразы с маржой > 20%"\n"Отключи все с конверсией < 2%"\n"Увеличь бюджет на топ-5 фраз на 30%"',
      color: 'green'
    },
    {
      icon: BarChart3,
      title: 'Дашборд на одном экране',
      description: 'Всё важное без скролла: Экономия, топ-фразы, проблемы. Не нужно быть аналитиком.',
      color: 'orange'
    },
    {
      icon: Bell,
      title: 'Умные уведомления',
      description: '"Фраза X съедает 20% бюджета с маржой 2%"\n"Конкурент поднял ставку на ключ Y"\n"Найдена новая прибыльная фраза"',
      color: 'red'
    },
    {
      icon: Sliders,
      title: 'Массовые операции',
      description: 'Изменить 100 ставок одним кликом. Применить правило ко всем кампаниям. Экономия 10+ часов в неделю.',
      color: 'teal'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      purple: 'bg-purple-100 text-purple-600',
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      orange: 'bg-orange-100 text-orange-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      red: 'bg-red-100 text-red-600',
      teal: 'bg-teal-100 text-teal-600',
      pink: 'bg-pink-100 text-pink-600',
      cyan: 'bg-cyan-100 text-cyan-600'
    }
    return colors[color as keyof typeof colors] || colors.purple
  }

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-2 sm:mb-3 md:mb-4 px-2">
            Всё, что нужно для прибыльной рекламы.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-center text-slate-600 mb-8 sm:mb-12 md:mb-16 px-2">
            И ничего лишнего.
          </p>

          {/* Features Grid 3 columns */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-3 sm:p-4 h-full hover:shadow-lg transition-shadow">
                  {/* Icon + Title in one row */}
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3 mb-2 sm:mb-2.5 md:mb-3">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg ${getColorClasses(feature.color)} flex items-center justify-center flex-shrink-0`}>
                      <feature.icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] md:w-5 md:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-[15px] md:text-base font-bold leading-tight">{feature.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] md:text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default KeyFeatures
