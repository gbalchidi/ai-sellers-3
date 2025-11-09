import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const leadSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  company: z.string(),
  monthlyRevenue: z.string(),
  skuCount: z.string(),
  marketplaces: z.array(z.string()),
  source: z.string(),
  timestamp: z.string(),
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validatedData = leadSchema.parse(body)

    // Log the lead data (in production, send to CRM)
    console.log('New lead received:', {
      ...validatedData,
      ip: req.headers.get('x-forwarded-for') || 'unknown',
      userAgent: req.headers.get('user-agent') || 'unknown'
    })

    // Here you would typically:
    // 1. Send to CRM (HubSpot, AmoCRM, etc.)
    // 2. Send notification email to sales team
    // 3. Send confirmation email to lead
    // 4. Track conversion in analytics
    // 5. Save to database

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    return NextResponse.json(
      { success: true, message: 'Lead created successfully' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Lead creation error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Invalid data format', errors: error.issues },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Failed to create lead' },
      { status: 500 }
    )
  }
}