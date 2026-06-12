'use server'

import { submitRegistration } from '@/lib/supabase/queries'
import { z } from 'zod'

const schema = z.object({
  swimmer_first:    z.string().min(1, 'Required'),
  swimmer_last:     z.string().min(1, 'Required'),
  swimmer_age:      z.coerce.number().int().min(5).max(18),
  dob:              z.string().min(1, 'Required'),
  group_preference: z.string().min(1, 'Required'),
  experience:       z.string().optional().default(''),
  parent_name:      z.string().min(1, 'Required'),
  email:            z.email('Invalid email'),
  phone:            z.string().min(7, 'Required'),
  referral:         z.string().optional().default(''),
  message:          z.string().optional().default(''),
})

export type RegisterFormValues = z.infer<typeof schema>
export type ActionResult = { success: true } | { success: false; errors: Record<string, string> }

export async function registerSwimmer(values: RegisterFormValues): Promise<ActionResult> {
  const parsed = schema.safeParse(values)

  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const [key, issues] of Object.entries(parsed.error.flatten().fieldErrors)) {
      errors[key] = (issues as string[])[0] ?? 'Invalid'
    }
    return { success: false, errors }
  }

  const result = await submitRegistration({
    ...parsed.data,
    swimmer_age: parsed.data.swimmer_age,
    experience:  parsed.data.experience  ?? null,
    referral:    parsed.data.referral    ?? null,
    message:     parsed.data.message     ?? null,
  })

  if (!result.success) {
    return { success: false, errors: { form: result.error ?? 'Submission failed' } }
  }
  return { success: true }
}
