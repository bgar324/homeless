'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ROUTES } from '@/lib/constants'
import { revalidatePath } from 'next/cache'

export async function createService(formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { data: organization } = await supabase
    .from('organizations')
    .select('id, lat, lng')
    .eq('user_id', user.id)
    .single()

  if (!organization) {
    return { error: 'Organization not found' }
  }

  const type = formData.get('type') as string
  const hours = formData.get('hours') as string
  const rules = formData.get('rules') as string
  const notes = formData.get('notes') as string

  const { error } = await supabase.from('services').insert({
    org_id: organization.id,
    type,
    hours,
    rules,
    notes,
    lat: organization.lat,
    lng: organization.lng,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.services)
  redirect(ROUTES.org.services)
}

export async function updateService(id: string, formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const type = formData.get('type') as string
  const hours = formData.get('hours') as string
  const rules = formData.get('rules') as string
  const notes = formData.get('notes') as string

  const { error } = await supabase
    .from('services')
    .update({
      type,
      hours,
      rules,
      notes,
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.services)
  return { success: true }
}

export async function deleteService(id: string) {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('services')
    .delete()
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath(ROUTES.org.services)
  return { success: true }
}
