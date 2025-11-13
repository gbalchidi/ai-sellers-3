'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

const SocialProofSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true })

  const testimonials = [
    {
      name: 'Андрей К.',
      role: 'Товары для дома, 42 SKU',
      budget: 'Бюджет: 65K₽/мес',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&q=80',
      quote: 'За первую неделю нашел 8 фраз, которые съедали 40% бюджета с маржой -3%. Отключил их — сэкономил 18K. Окупилось за 2 дня.',
      badge: 'Экономия 27% за месяц'
    },
    {
      name: 'Михаил Д.',
      role: 'Одежда, 180 SKU',
      budget: 'Бюджет: 320K₽/мес',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&q=80',
      quote: 'Наконец-то понимаю, где зарабатываю, а где теряю. Раньше смотрел только ДРР. Оказалось, фразы с ДРР 15% дают маржу 25%, а с ДРР 30% — только 8%.',
      badge: '+34% прибыль за 2 месяца'
    },
    {
      name: 'Дмитрий П.',
      role: 'РА "МаркетПро"',
      clients: '23 клиента',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&q=80',
      quote: 'Управляем 23 клиентами. Раньше каждому нужен был аналитик. Теперь AI делает 80% работы. Масштабировались без найма.',
      badge: 'White-label для агентств'
    }
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            127 селлеров уже экономят с нами
          </h2>
          <p className="text-xl text-center text-slate-600 mb-12">
            Средняя экономия: 120,000₽ в месяц
          </p>

          {/* Testimonial Cards - 3 columns, carousel on mobile */}
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow h-full flex flex-col">
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-base font-medium mb-6 text-slate-800 flex-grow">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">{testimonial.name}</h4>
                        <p className="text-xs text-slate-600">{testimonial.role}</p>
                      </div>
                    </div>

                    {/* Budget or Clients Info */}
                    {testimonial.budget && (
                      <p className="text-xs text-slate-500">{testimonial.budget}</p>
                    )}
                    {testimonial.clients && (
                      <p className="text-xs text-slate-500">{testimonial.clients}</p>
                    )}

                    {/* Badge */}
                    <div className="pt-2">
                      <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                        {testimonial.badge}
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default SocialProofSection