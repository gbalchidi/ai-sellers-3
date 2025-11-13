'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const FAQ = () => {
  const { ref, inView } = useInView({ triggerOnce: true })

  const faqs = [
    {
      question: 'Как рассчитывается маржинальность?',
      answer: `Мы используем полную формулу прибыли:

Маржа = Выручка - Реклама - Себестоимость - Комиссия WB - Логистика - Штрафы - Возвраты

Все данные берем автоматически из API WB, кроме себестоимости (её вы указываете 1 раз).`
    },
    {
      question: 'Безопасно ли давать доступ к WB API?',
      answer: `Абсолютно. Мы используем официальный WB Partner API с read-only токеном для аналитики и write-токеном только для управления рекламой.

Мы не имеем доступа к вашим финансам или личным данным. Токен можно отозвать в любой момент в ЛК WB.`
    },
    {
      question: 'Что если я захочу отменить подписку?',
      answer: `Вы можете отменить в любой момент без объяснений. Списания прекратятся сразу, доступ сохранится до конца оплаченного периода.

+ Гарантия возврата денег в течение 30 дней, если не увидите результата.`
    },
    {
      question: 'Работает ли с Ozon?',
      answer: `Сейчас работаем только с Wildberries. Поддержка Ozon планируется на Q2 2026.

Если вы готовы стать бета-тестером Ozon-версии, оставьте email в форме ниже.`
    },
    {
      question: 'Сколько экономят в среднем?',
      answer: `На основе 127 активных пользователей:
• Средняя экономия: 28% рекламного бюджета
• Диапазон: от 15% до 45%
• Средний селлер с бюджетом 200K₽ экономит 56,000₽/мес

Первая экономия видна в течение 7 дней.`
    },
    {
      question: 'Чем вы отличаетесь от MPStats/Sellego?',
      answer: `3 ключевых отличия:

1. Мы оптимизируем МАРЖУ, а не ДРР
   (конкуренты не учитывают полную юнит-экономику)

2. AI-чат интерфейс вместо сложных дашбордов
   (управление на естественном языке)

3. В 5 раз дешевле (от 990₽ vs 5,000₽+)`
    },
    {
      question: 'Что будет, если моя ниша очень специфична?',
      answer: `Наш алгоритм работает для любой категории на WB. Мы учитываем средние показатели по вашей категории: возвраты, конверсии, сезонность.

Если у вас уникальная бизнес-модель, напишите нам — настроим индивидуально.`
    }
  ]

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-2 sm:mb-3 md:mb-4 px-2">
            Остались вопросы?
          </h2>
          <p className="text-base sm:text-lg text-center text-slate-600 mb-8 sm:mb-10 md:mb-12 px-2">
            Ответы на частые вопросы
          </p>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white rounded-lg px-3 sm:px-4 md:px-6 border border-slate-200 shadow-sm"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base md:text-lg font-semibold hover:no-underline py-3 sm:py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 whitespace-pre-line pb-3 sm:pb-4 text-xs sm:text-sm">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ
