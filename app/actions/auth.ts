'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ROUTES } from '@/lib/constants'
import type { UserRole } from '@/lib/types'

export async function signUp(email: string, password: string) {
  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  return { data }
}

export async function signIn(email: string, password: string) {
  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  // Check if user has a role set
  const { data: userData } = await supabase
    .from('users')
    .select('role')
    .eq('id', data.user.id)
    .single()

  if (!userData?.role) {
    redirect(ROUTES.auth.role)
  }

  // Redirect based on role
  switch (userData.role) {
    case 'client':
      redirect(ROUTES.client.home)
    case 'donor':
      redirect(ROUTES.donor.home)
    case 'org':
      redirect(ROUTES.org.dashboard)
    default:
      redirect('/')
  }
}

export async function signOut() {
  const supabase = await createServerSupabaseClient()
  await supabase.auth.signOut()
  redirect('/')
}

export async function setUserRole(role: UserRole) {
  const supabase = await createServerSupabaseClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'Not authenticated' }
  }

  // Insert or update user role
  const { error } = await supabase
    .from('users')
    .upsert({
      id: user.id,
      email: user.email!,
      role,
    })

  if (error) {
    return { error: error.message }
  }

  // Redirect based on role
  switch (role) {
    case 'client':
      redirect(ROUTES.client.home)
    case 'donor':
      redirect(ROUTES.donor.home)
    case 'org':
      redirect(ROUTES.org.dashboard)
  }
}

export async function requireAuth() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect(ROUTES.auth.login)
  }

  return user
}

export async function requireRole(allowedRoles: UserRole[]) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: userData } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!userData?.role) {
    redirect('/auth/role')
  }

  if (!allowedRoles.includes(userData.role as UserRole)) {
    // Wrong role - redirect to their correct dashboard
    switch (userData.role) {
      case 'client':
        redirect('/in-need')
      case 'donor':
        redirect('/donate')
      case 'org':
        redirect('/org/dashboard')
      default:
        redirect('/')
    }
  }

  return { user: userData as User, role: userData.role as UserRole }
}
