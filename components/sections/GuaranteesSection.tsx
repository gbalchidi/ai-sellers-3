'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Clock, TrendingUp, HeadphonesIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const guarantees = [
  {
    icon: Shield,
    title: '14 дней бесплатно',
    description: 'Полный функционал без ограничений. Не понравится — просто отмените подписку.',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    icon: Clock,
    title: 'Результат за 7 дней',
    description: 'Если не увидите первые результаты за неделю — вернем деньги за первый месяц.',
    color: 'from-green-500 to-teal-600'
  },
  {
    icon: TrendingUp,
    title: 'Гарантия роста маржи',
    description: 'Обещаем рост маржинальности минимум на 15% за 60 дней или вернем деньги.',
    color: 'from-purple-500 to-pink-600'
  },
  {
    icon: HeadphonesIcon,
    title: 'Поддержка 24/7',
    description: 'Персональный менеджер поможет настроить платформу и обучит команду.',
    color: 'from-orange-500 to-red-600'
  }
]

export default function GuaranteesSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-indigo-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
            🛡️ Гарантии
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Мы уверены в{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              результате
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Поэтому даем железные гарантии каждому клиенту
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 group">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${guarantee.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <guarantee.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">
                  {guarantee.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {guarantee.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="px-4 py-2">
              🔒 SSL защита данных
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              📊 Соответствие 152-ФЗ
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              💳 Безопасные платежи
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              🏆 Сертифицировано ISO
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  )
}