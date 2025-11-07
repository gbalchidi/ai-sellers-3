'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, TrendingDown, Award, Quote } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const caseStudies = [
  {
    name: 'Алексей Петров',
    company: 'ООО "ТехноПром"',
    category: 'Электроника',
    sku: '350 SKU',
    avatar: '👨‍💼',
    results: {
      before: {
        drr: '45%',
        margin: '8%',
        adSpend: '450 000 ₽/мес',
        profit: '360 000 ₽/мес'
      },
      after: {
        drr: '28%',
        margin: '22%',
        adSpend: '320 000 ₽/мес',
        profit: '880 000 ₽/мес'
      }
    },
    quote: 'За 2 месяца мы снизили ДРР на 40% и увеличили прибыль в 2.4 раза. Теперь я точно знаю маржинальность каждой фразы.',
    improvement: '+144% прибыли'
  },
  {
    name: 'Мария Соколова',
    company: 'Beauty Expert',
    category: 'Косметика',
    sku: '180 SKU',
    avatar: '👩‍💼',
    results: {
      before: {
        drr: '38%',
        margin: '12%',
        adSpend: '280 000 ₽/мес',
        profit: '420 000 ₽/мес'
      },
      after: {
        drr: '25%',
        margin: '28%',
        adSpend: '210 000 ₽/мес',
        profit: '784 000 ₽/мес'
      }
    },
    quote: 'Платформа выявила 30% убыточных фраз, которые мы отключили. Экономия 70к в месяц сразу пошла в прибыль.',
    improvement: '+87% прибыли'
  },
  {
    name: 'Дмитрий Волков',
    company: 'SportLife',
    category: 'Спорттовары',
    sku: '520 SKU',
    avatar: '👨‍💼',
    results: {
      before: {
        drr: '52%',
        margin: '5%',
        adSpend: '780 000 ₽/мес',
        profit: '195 000 ₽/мес'
      },
      after: {
        drr: '31%',
        margin: '19%',
        adSpend: '520 000 ₽/мес',
        profit: '741 000 ₽/мес'
      }
    },
    quote: 'AI-алгоритмы помогли найти скрытые точки роста. Теперь управляю 500+ SKU из одного окна за 30 минут в день.',
    improvement: '+280% прибыли'
  }
]

export default function CaseStudiesSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            <Award className="w-3 h-3 mr-1" />
            Кейсы клиентов
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Реальные результаты за{' '}
            <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              60 дней
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Средний рост прибыли наших клиентов — 170%
          </p>
        </motion.div>

        <div className="space-y-8 max-w-6xl mx-auto">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Before/After Metrics */}
                  <div className="p-8 bg-gradient-to-br from-gray-50 to-white">
                    <div className="flex items-start gap-4 mb-6">
                      <span className="text-4xl">{study.avatar}</span>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{study.name}</h3>
                        <p className="text-sm text-gray-600">{study.company}</p>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {study.category}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {study.sku}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Результаты:</h4>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-gray-500 uppercase">До</p>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">ДРР:</span>
                              <span className="font-medium text-red-600">{study.results.before.drr}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Маржа:</span>
                              <span className="font-medium text-red-600">{study.results.before.margin}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Реклама:</span>
                              <span className="font-medium">{study.results.before.adSpend}</span>
                            </div>
                            <div className="flex justify-between text-sm pt-2 border-t">
                              <span className="text-gray-600">Прибыль:</span>
                              <span className="font-bold">{study.results.before.profit}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-medium text-gray-500 uppercase">После</p>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">ДРР:</span>
                              <span className="font-medium text-green-600">{study.results.after.drr}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Маржа:</span>
                              <span className="font-medium text-green-600">{study.results.after.margin}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Реклама:</span>
                              <span className="font-medium">{study.results.after.adSpend}</span>
                            </div>
                            <div className="flex justify-between text-sm pt-2 border-t">
                              <span className="text-gray-600">Прибыль:</span>
                              <span className="font-bold text-green-600">{study.results.after.profit}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
                        <span className="text-2xl font-bold text-green-600">
                          {study.improvement}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col justify-center">
                    <Quote className="w-8 h-8 text-indigo-300 mb-4" />
                    <blockquote className="text-gray-700 italic leading-relaxed mb-4">
                      "{study.quote}"
                    </blockquote>
                    <div className="text-sm text-gray-600">
                      — {study.name}, {study.company}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16"
        >
          <Card className="p-8 bg-gradient-to-r from-green-500 to-teal-600 text-white">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-8">
                Средние показатели по всем клиентам
              </h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div>
                  <TrendingDown className="w-8 h-8 mx-auto mb-2 text-green-100" />
                  <div className="text-3xl font-bold mb-1">-38%</div>
                  <p className="text-green-100">Снижение ДРР</p>
                </div>
                <div>
                  <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-100" />
                  <div className="text-3xl font-bold mb-1">+170%</div>
                  <p className="text-green-100">Рост прибыли</p>
                </div>
                <div>
                  <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-100" />
                  <div className="text-3xl font-bold mb-1">+15%</div>
                  <p className="text-green-100">Рост маржи</p>
                </div>
                <div>
                  <TrendingDown className="w-8 h-8 mx-auto mb-2 text-green-100" />
                  <div className="text-3xl font-bold mb-1">-25%</div>
                  <p className="text-green-100">Расходы на рекламу</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}