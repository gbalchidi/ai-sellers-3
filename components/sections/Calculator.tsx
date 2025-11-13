'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calculator as CalcIcon, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { SignupForm } from '@/components/SignupForm'

interface CalculatorData {
  skuCount: number
  adBudget: number
  category: string
}

// Категории и их множители согласно PRD
const CATEGORIES = [
  { value: 'clothing', label: 'Одежда', multiplier: 1.2 },
  { value: 'electronics', label: 'Электроника', multiplier: 0.9 },
  { value: 'food', label: 'Продукты питания', multiplier: 0.8 },
  { value: 'home', label: 'Товары для дома', multiplier: 1.0 },
  { value: 'beauty', label: 'Красота и здоровье', multiplier: 1.1 },
  { value: 'kids', label: 'Детские товары', multiplier: 1.0 },
  { value: 'sports', label: 'Спорт и отдых', multiplier: 0.95 },
  { value: 'other', label: 'Другое', multiplier: 1.0 }
]

const Calculator = () => {
  const [isFormOpen, setIsFormOpen] = useState(false)

  // Функция для форматирования чисел с пробелами (одинаково на сервере и клиенте)
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  }

  const [data, setData] = useState<CalculatorData>({
    skuCount: 80,
    adBudget: 200000,
    category: 'clothing'
  })

  const [results, setResults] = useState({
    monthlySavings: 0,
    yearlySavings: 0
  })

  // Автоматический расчет при изменении данных
  const calculateSavings = () => {
    // Формула: Экономия = Бюджет × 28% × Корректировка по категории
    const basePercentage = 0.28 // 28% средний процент неэффективных фраз
    const categoryData = CATEGORIES.find(cat => cat.value === data.category)
    const multiplier = categoryData?.multiplier || 1.0

    const monthlySavings = Math.round(data.adBudget * basePercentage * multiplier)
    const yearlySavings = monthlySavings * 12

    setResults({
      monthlySavings,
      yearlySavings
    })
  }

  // Пересчитывать при каждом изменении данных
  useEffect(() => {
    calculateSavings()
  }, [data])

  return (
    <section id="calculator" className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-2">
            Сколько вы сможете сэкономить?
          </h2>

          <Card className="border-primary/20">
            <CardContent className="p-4 sm:p-6 md:p-8">
              <div className="space-y-5 sm:space-y-6 md:space-y-8">
                {/* Ad Budget Slider */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-between items-center gap-3">
                    <Label className="text-sm sm:text-[15px] md:text-base font-medium">
                      Ваш месячный рекламный бюджет
                    </Label>
                    <span className="text-base sm:text-lg font-semibold text-primary whitespace-nowrap">
                      {formatNumber(data.adBudget)}₽
                    </span>
                  </div>
                  <Slider
                    value={[data.adBudget]}
                    onValueChange={(value) => setData({ ...data, adBudget: value[0] })}
                    min={0}
                    max={1000000}
                    step={10000}
                    className="flex-1"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>0₽</span>
                    <span>1,000,000₽</span>
                  </div>
                </div>

                {/* SKU Count Slider */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-between items-center gap-3">
                    <Label className="text-sm sm:text-[15px] md:text-base font-medium">
                      Количество SKU
                    </Label>
                    <span className="text-base sm:text-lg font-semibold text-primary whitespace-nowrap">
                      {data.skuCount}
                    </span>
                  </div>
                  <Slider
                    value={[data.skuCount]}
                    onValueChange={(value) => setData({ ...data, skuCount: value[0] })}
                    min={10}
                    max={500}
                    step={10}
                    className="flex-1"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>10</span>
                    <span>500</span>
                  </div>
                </div>

                {/* Category Dropdown */}
                <div className="space-y-3 sm:space-y-4">
                  <Label className="text-sm sm:text-[15px] md:text-base font-medium">
                    Ваша категория
                  </Label>
                  <Select
                    value={data.category}
                    onValueChange={(value) => setData({ ...data, category: value })}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Выберите категорию" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Results Display */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 sm:mt-7 md:mt-8 pt-6 sm:pt-7 md:pt-8 border-t space-y-4 sm:space-y-5 md:space-y-6"
                >
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-center mb-4 sm:mb-5 md:mb-6">
                    ВАША ЭКОНОМИЯ:
                  </h3>

                  {/* Monthly Savings */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                      <span className="text-2xl sm:text-3xl md:text-4xl">💰</span>
                      <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                        <CountUp
                          end={results.monthlySavings}
                          duration={1}
                          separator=" "
                          suffix=" ₽"
                        />
                      </p>
                    </div>
                    <p className="text-sm sm:text-base md:text-lg text-muted-foreground">/ месяц</p>
                  </div>

                  {/* Yearly Savings */}
                  <div className="text-center">
                    <p className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground">
                      <CountUp
                        end={results.yearlySavings}
                        duration={1}
                        separator=" "
                        suffix=" ₽"
                      />
                    </p>
                    <p className="text-sm sm:text-base text-muted-foreground">в год</p>
                  </div>

                  {/* CTA Button */}
                  <Button
                    className="w-full"
                    size="lg"
                    variant="default"
                    onClick={() => {
                      if (typeof window !== 'undefined' && window.analytics) {
                        window.analytics.track("Calculator CTA Clicked", {
                          budget: data.adBudget,
                          sku: data.skuCount,
                          category: data.category,
                          savings: results.monthlySavings
                        });
                      }
                      setIsFormOpen(true);
                    }}
                  >
                    РАССЧИТАТЬ ПОДРОБНЕЕ →
                  </Button>

                  {/* Bottom Text */}
                  <p className="text-center text-xs sm:text-sm text-muted-foreground pt-3 sm:pt-4 px-2">
                    Средняя экономия наших пользователей: 28% бюджета на основе 127 реальных кейсов.
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <SignupForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  )
}

export default Calculator