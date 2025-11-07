'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Users, TrendingUp, Brain, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import AnimatedCounter from '@/components/custom/AnimatedCounter'

const metrics = [
  { id: 1, value: 50000, suffix: '+', label: 'Фраз в анализе', icon: Brain },
  { id: 2, value: 25, suffix: '%', label: 'Рост маржи', prefix: '+', icon: TrendingUp },
  { id: 3, value: 100, suffix: '+', label: 'Кампаний сразу', icon: Zap },
  { id: 4, value: 70, suffix: '%', label: 'ROI рекламы', prefix: '+', icon: TrendingUp }
]

const features = [
  'Полная воронка от клика до выкупа',
  'Реальная маржа по каждой фразе',
  'Автоматизация рутинных операций',
  'AI-предсказание эффективности'
]

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  const scrollToDemo = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToCalculator = () => {
    document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 via-background to-background pt-20 pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <Badge className="mb-4 px-4 py-1.5 text-sm font-medium bg-indigo-100 text-indigo-700 border-indigo-200">
              🚀 AI-платформа #1 для селлеров маркетплейсов
            </Badge>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Управляйте маржинальностью
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              500+ SKU
            </span>{' '}
            из одного окна
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            <strong>AI-платформа для селлеров</strong>, которые считают деньги, а не надеются на удачу.
            Полная воронка от клика до выкупа. Реальная маржа по каждой фразе. Автоматизация рутины.
          </motion.p>

          {/* Features list (mobile view) */}
          <motion.div
            variants={itemVariants}
            className="md:hidden space-y-2 mb-8"
          >
            {features.map((feature, index) => (
              <div key={index} className="flex items-center justify-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </motion.div>

          {/* Metrics Grid */}
          <motion.div
            variants={itemVariants}
            className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          >
            {metrics.map((metric) => (
              <Card
                key={metric.id}
                className="p-6 bg-white/80 backdrop-blur-sm border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <metric.icon className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 flex items-center justify-center">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    duration={2}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {metric.label}
                </p>
              </Card>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              onClick={scrollToDemo}
              className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              📈 Получить демо-доступ
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={scrollToCalculator}
              className="text-lg px-8 py-6 border-2 hover:border-indigo-600 hover:text-indigo-600 transition-all duration-300"
            >
              💰 Рассчитать экономию
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600"
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" />
              <span>
                <strong className="text-gray-900">1000+</strong> селлеров уже с нами
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
              <span>
                <strong className="text-gray-900">4.8/5</strong> рейтинг
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}