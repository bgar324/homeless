'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { autoTagNeed } from '@/lib/ai/tagging'
import { redirect } from 'next/navigation'
import { ROUTES } from '@/lib/constants'
import { revalidatePath } from 'next/cache'

export async function createNeed(formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { data: organization } = await supabase
    .from('organizations')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!organization) {
    return { error: 'Organization not found' }
  }

  const item = formData.get('item') as string
  const description = formData.get('description') as string
  const quantity_needed = parseInt(formData.get('quantity_needed') as string)
  const useAI = formData.get('useAI') === 'true'

  let category = formData.get('category') as string
  let urgency = formData.get('urgency') as string
  let ai_summary = null

  if (useAI) {
    const aiResult = await autoTagNeed(item, description)
    category = aiResult.category
    urgency = aiResult.urgency
    ai_summary = aiResult.ai_summary
  }

  const { error } = await supabase.from('donation_needs').insert({
    org_id: organization.id,
    item,
    description,
    quantity_needed,
    category,
    urgency,
    ai_summary,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.needs)
  redirect(ROUTES.org.needs)
}

export async function updateNeed(id: string, formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const item = formData.get('item') as string
  const description = formData.get('description') as string
  const quantity_needed = parseInt(formData.get('quantity_needed') as string)
  const category = formData.get('category') as string
  const urgency = formData.get('urgency') as string

  const { error } = await supabase
    .from('donation_needs')
    .update({
      item,
      description,
      quantity_needed,
      category,
      urgency,
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.needs)
  return { success: true }
}

export async function deleteNeed(id: string) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('donation_needs')
    .delete()
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.needs)
  return { success: true }
}

export async function claimNeed(needId: string, quantity: number) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase.from('donor_claims').insert({
    donor_id: user.id,
    need_id: needId,
    quantity,
    status: 'confirmed',
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.donor.home)
  return { success: true }
}
