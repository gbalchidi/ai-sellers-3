'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, X, Sparkles, Rocket } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useState } from 'react'

const pricingPlans = {
  monthly: [
    {
      name: 'Professional',
      price: '29 900',
      period: '/месяц',
      description: 'Для растущих селлеров',
      icon: Sparkles,
      color: 'from-indigo-500 to-purple-600',
      features: [
        { text: 'До 100 SKU', included: true },
        { text: '3 маркетплейса', included: true },
        { text: 'Расчет маржинальности', included: true },
        { text: 'Автоматизация ставок', included: true },
        { text: 'Базовая аналитика', included: true },
        { text: 'Email поддержка', included: true },
        { text: 'API доступ', included: false },
        { text: 'White-label', included: false }
      ],
      cta: 'Начать 14 дней бесплатно',
      popular: false
    },
    {
      name: 'Enterprise',
      price: '79 900',
      period: '/месяц',
      description: 'Для крупных команд',
      icon: Rocket,
      color: 'from-purple-600 to-pink-600',
      features: [
        { text: 'Неограниченно SKU', included: true },
        { text: 'Все маркетплейсы', included: true },
        { text: 'Расчет маржинальности', included: true },
        { text: 'AI-оптимизация', included: true },
        { text: 'Продвинутая аналитика', included: true },
        { text: 'Приоритетная поддержка 24/7', included: true },
        { text: 'API доступ', included: true },
        { text: 'White-label', included: true }
      ],
      cta: 'Получить персональное предложение',
      popular: true
    }
  ],
  yearly: [
    {
      name: 'Professional',
      price: '24 900',
      period: '/месяц',
      originalPrice: '29 900',
      description: 'Для растущих селлеров',
      icon: Sparkles,
      color: 'from-indigo-500 to-purple-600',
      features: [
        { text: 'До 100 SKU', included: true },
        { text: '3 маркетплейса', included: true },
        { text: 'Расчет маржинальности', included: true },
        { text: 'Автоматизация ставок', included: true },
        { text: 'Базовая аналитика', included: true },
        { text: 'Email поддержка', included: true },
        { text: 'API доступ', included: false },
        { text: 'White-label', included: false }
      ],
      cta: 'Начать 14 дней бесплатно',
      popular: false,
      savings: 'Экономия 60 000 ₽/год'
    },
    {
      name: 'Enterprise',
      price: '66 900',
      period: '/месяц',
      originalPrice: '79 900',
      description: 'Для крупных команд',
      icon: Rocket,
      color: 'from-purple-600 to-pink-600',
      features: [
        { text: 'Неограниченно SKU', included: true },
        { text: 'Все маркетплейсы', included: true },
        { text: 'Расчет маржинальности', included: true },
        { text: 'AI-оптимизация', included: true },
        { text: 'Продвинутая аналитика', included: true },
        { text: 'Приоритетная поддержка 24/7', included: true },
        { text: 'API доступ', included: true },
        { text: 'White-label', included: true }
      ],
      cta: 'Получить персональное предложение',
      popular: true,
      savings: 'Экономия 156 000 ₽/год'
    }
  ]
}

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const plans = pricingPlans[billingPeriod]

  const scrollToDemo = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={ref} id="pricing-section" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-purple-100 text-purple-700 border-purple-200">
            💎 Тарифы
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Инвестиция, которая{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              окупается за 30 дней
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            ROI от внедрения платформы — 300-500%
          </p>

          {/* Billing Toggle */}
          <Tabs defaultValue="monthly" value={billingPeriod} onValueChange={(v) => setBillingPeriod(v as 'monthly' | 'yearly')}>
            <TabsList className="inline-flex h-12 px-1 bg-gray-100">
              <TabsTrigger value="monthly" className="px-6">Ежемесячно</TabsTrigger>
              <TabsTrigger value="yearly" className="px-6">
                Ежегодно
                <Badge className="ml-2 bg-green-100 text-green-700">-20%</Badge>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
            >
              <Card className={`relative p-8 h-full ${plan.popular ? 'border-2 border-purple-500 shadow-2xl' : 'border shadow-lg'} hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white">
                    Популярный выбор
                  </Badge>
                )}

                <div className="text-center mb-6">
                  <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${plan.color} text-white mb-4`}>
                    <plan.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <div className="text-center mb-6">
                  {billingPeriod === 'yearly' && 'originalPrice' in plan && (
                    <div className="text-gray-400 line-through text-lg">
                      {plan.originalPrice} ₽
                    </div>
                  )}
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-xl text-gray-600">₽</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  {'savings' in plan && (
                    <Badge className="mt-2 bg-green-100 text-green-700 border-green-200">
                      {plan.savings}
                    </Badge>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToDemo}
                  className={`w-full ${plan.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : ''}`}
                  size="lg"
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <Card className="p-8 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                💰 Хотите рассчитать вашу экономию?
              </h3>
              <p className="text-gray-600 mb-6">
                Узнайте, сколько вы сэкономите на рекламе за первые 3 месяца использования платформы
              </p>
              <Button onClick={scrollToDemo} variant="outline" size="lg">
                Рассчитать экономию →
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}