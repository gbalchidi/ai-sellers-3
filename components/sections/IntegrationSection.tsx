'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Check, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const marketplaces = [
  { name: 'Wildberries', logo: '/logos/wildberries.svg', color: 'bg-purple-100' },
  { name: 'Ozon', logo: '/logos/ozon.svg', color: 'bg-blue-100' },
  { name: 'Яндекс.Маркет', logo: '/logos/yandex-market.svg', color: 'bg-yellow-100' },
  { name: 'СберМегаМаркет', logo: '/logos/sber-megamarket.svg', color: 'bg-green-100' },
  { name: 'AliExpress', logo: '/logos/aliexpress.svg', color: 'bg-red-100' },
  { name: 'Авито', logo: '/logos/avito.svg', color: 'bg-indigo-100' },
  { name: 'KazanExpress', logo: '/logos/kazanexpress.svg', color: 'bg-orange-100' },
  { name: 'ВкусВилл', logo: '/logos/vkusvill.svg', color: 'bg-teal-100' }
]

const integrationFeatures = [
  'Автоматическая синхронизация данных через API',
  'Обновление метрик в реальном времени',
  'Единая панель для всех маркетплейсов',
  'Подключение за 15 минут'
]

export default function IntegrationSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-indigo-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-indigo-100 text-indigo-700 border-indigo-200">
            <Zap className="w-3 h-3 mr-1" />
            Интеграции
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Работаем со всеми{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              маркетплейсами
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Подключайтесь через официальные API за 15 минут
          </p>
        </motion.div>

        {/* Marketplace Logos Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12"
        >
          {marketplaces.map((marketplace, index) => (
            <motion.div
              key={marketplace.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className={`${marketplace.color} rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
            >
              <div className="text-center">
                <div className="h-12 flex items-center justify-center mb-2">
                  {/* В реальном проекте здесь будут логотипы */}
                  <span className="text-2xl font-bold text-gray-700">
                    {marketplace.name.charAt(0)}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {marketplace.name}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-xl font-bold text-center mb-6 text-gray-900">
              Полная интеграция включает:
            </h3>
            <div className="space-y-3">
              {integrationFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Coming Soon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            + еще 7 маркетплейсов в разработке
          </p>
        </motion.div>
      </div>
    </section>
  )
}