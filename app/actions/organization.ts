'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { verifyOrganization } from '@/lib/ai/verification'
import { revalidatePath } from 'next/cache'
import { ROUTES } from '@/lib/constants'

export async function createOrganization(formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const name = formData.get('name') as string
  const address = formData.get('address') as string

  const aiResult = await verifyOrganization(name, address)

  const { data, error } = await supabase
    .from('organizations')
    .insert({
      user_id: user.id,
      name,
      address,
      verified: aiResult.status === 'verified',
      verification_status: aiResult.status,
      verification_notes: aiResult.notes,
      verification_confidence: aiResult.confidence,
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.profile)
  return { data }
}

export async function updateOrganization(id: string, formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const name = formData.get('name') as string
  const address = formData.get('address') as string

  const { error } = await supabase
    .from('organizations')
    .update({
      name,
      address,
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.profile)
  return { success: true }
}
