'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Loader2, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

const formSchema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  email: z.string().email('Введите корректный email'),
  phone: z.string().regex(/^\+?[0-9]{10,15}$/, 'Введите корректный номер телефона'),
  company: z.string().min(2, 'Название компании должно содержать минимум 2 символа'),
  monthlyRevenue: z.string().min(1, 'Выберите месячный оборот'),
  skuCount: z.string().min(1, 'Выберите количество SKU'),
  marketplaces: z.array(z.string()).min(1, 'Выберите хотя бы один маркетплейс'),
  agreement: z.boolean().refine((val) => val === true, {
    message: 'Необходимо согласие на обработку персональных данных',
  }),
})

type FormData = z.infer<typeof formSchema>

interface DemoFormProps {
  onSuccess?: () => void
}

export default function DemoForm({ onSuccess }: DemoFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      monthlyRevenue: '',
      skuCount: '',
      marketplaces: [],
      agreement: false,
    },
  })

  async function onSubmit(data: FormData) {
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          source: 'landing_page',
          timestamp: new Date().toISOString(),
          utm_source: new URLSearchParams(window.location.search).get('utm_source') || 'direct',
          utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || 'none',
          utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || 'none',
        }),
      })

      if (!response.ok) throw new Error('Failed to submit form')

      setIsSuccess(true)
      toast.success('Заявка отправлена!', {
        description: 'Мы свяжемся с вами в течение 30 минут',
      })

      form.reset()
      onSuccess?.()

      // Reset success state after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000)
    } catch (error) {
      toast.error('Ошибка', {
        description: 'Произошла ошибка при отправке заявки. Попробуйте еще раз.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Спасибо за заявку!
        </h3>
        <p className="text-gray-600">
          Менеджер свяжется с вами в течение 30 минут
        </p>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Имя *</FormLabel>
                <FormControl>
                  <Input placeholder="Иван Иванов" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Телефон *</FormLabel>
                <FormControl>
                  <Input placeholder="+7 (999) 999-99-99" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email *</FormLabel>
              <FormControl>
                <Input placeholder="ivan@company.ru" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Компания *</FormLabel>
              <FormControl>
                <Input placeholder="ООО Рога и Копыта" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="monthlyRevenue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Месячный оборот *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите диапазон" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="1000000">До 1 млн руб</SelectItem>
                    <SelectItem value="5000000">1-5 млн руб</SelectItem>
                    <SelectItem value="10000000">5-10 млн руб</SelectItem>
                    <SelectItem value="20000000">10-20 млн руб</SelectItem>
                    <SelectItem value="50000000">Более 20 млн руб</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="skuCount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Количество SKU *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите количество" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="50">До 50</SelectItem>
                    <SelectItem value="100">50-100</SelectItem>
                    <SelectItem value="300">100-300</SelectItem>
                    <SelectItem value="500">300-500</SelectItem>
                    <SelectItem value="1000">Более 500</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="marketplaces"
          render={() => (
            <FormItem>
              <FormLabel>Маркетплейсы *</FormLabel>
              <div className="grid grid-cols-2 gap-4">
                {['Wildberries', 'Ozon', 'Яндекс.Маркет', 'СберМегаМаркет'].map((marketplace) => (
                  <FormField
                    key={marketplace}
                    control={form.control}
                    name="marketplaces"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={marketplace}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(marketplace)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, marketplace])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== marketplace
                                      )
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer">
                            {marketplace}
                          </FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="agreement"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="font-normal text-sm">
                  Я согласен на обработку персональных данных в соответствии с{' '}
                  <a href="/privacy" className="text-indigo-600 hover:underline">
                    политикой конфиденциальности
                  </a>
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Отправляем...
            </>
          ) : (
            '📈 Получить демо-доступ'
          )}
        </Button>

        <p className="text-xs text-center text-gray-500">
          🔒 Ваши данные защищены и не будут переданы третьим лицам
        </p>
      </form>
    </Form>
  )
}