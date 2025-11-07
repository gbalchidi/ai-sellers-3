'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import DemoForm from '@/components/custom/DemoForm'
import { Clock, Users, TrendingUp, Zap } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Быстрый старт',
    description: 'Подключение за 15 минут'
  },
  {
    icon: Users,
    title: 'Персональный менеджер',
    description: 'Поможем настроить под ваши задачи'
  },
  {
    icon: TrendingUp,
    title: 'Гарантия результата',
    description: 'Или вернем деньги'
  },
  {
    icon: Zap,
    title: 'Без ограничений',
    description: 'Полный функционал на 14 дней'
  }
]

export default function CTASection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section ref={ref} id="cta-section" className="py-20 bg-gradient-to-b from-indigo-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            🚀 Начните сейчас
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Готовы увеличить прибыль{' '}
            <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              на 170%
            </span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Запишитесь на персональную демонстрацию и получите 14 дней бесплатного доступа
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Card className="p-8 shadow-2xl">
                <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">
                  Запишитесь на демонстрацию
                </h3>
                <DemoForm />
              </Card>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-6"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Что вы получите на демо:
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Анализ вашей текущей рекламной стратегии</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Расчет потенциальной экономии для вашего бизнеса</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Персональную настройку платформы под ваши задачи</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>План внедрения и обучение команды</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>14 дней полного доступа бесплатно</span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="p-4 hover:shadow-lg transition-all duration-300">
                    <benefit.icon className="w-8 h-8 text-indigo-600 mb-2" />
                    <h4 className="font-semibold text-sm text-gray-900 mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-xs text-gray-600">
                      {benefit.description}
                    </p>
                  </Card>
                ))}
              </div>

              {/* Urgency */}
              <Card className="p-6 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🔥</div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      Специальное предложение
                    </h4>
                    <p className="text-sm text-gray-600">
                      Первым 10 клиентам — скидка 30% на 3 месяца
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Footer Trust Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-gray-500 mb-4">
            Нажимая кнопку, вы соглашаетесь с условиями использования и политикой конфиденциальности
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <span>📞 +7 (495) 123-45-67</span>
            <span>✉️ hello@ai-margin.ru</span>
            <span>💬 Telegram: @ai_margin_support</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}