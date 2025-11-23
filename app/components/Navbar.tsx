'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { User } from '@/lib/types'
import { Button } from './ui/Button'
import { UserCircle, LogOut, Home, Heart, HandHelping, Building2, RefreshCw } from 'lucide-react'
import { signOut } from '@/app/actions/auth'
import { useRouter } from 'next/navigation'

export function Navbar() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function loadUser() {
      const { data: { user: authUser } } = await supabase.auth.getUser()

      if (authUser) {
        const { data } = await supabase
          .from('users')
          .select('*')
          .eq('id', authUser.id)
          .single()

        setUser(data)
      }

      setLoading(false)
    }

    loadUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single()
          .then(({ data }) => setUser(data))
      } else {
        setUser(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleSignOut = async () => {
    await signOut()
    setShowUserMenu(false)
    router.push('/')
  }

  const getRoleDisplay = (role: string) => {
    switch (role) {
      case 'client': return { label: 'Client', icon: HandHelping, color: 'text-blue-600' }
      case 'donor': return { label: 'Donor', icon: Heart, color: 'text-red-600' }
      case 'org': return { label: 'Organization', icon: Building2, color: 'text-purple-600' }
      default: return { label: 'User', icon: UserCircle, color: 'text-gray-600' }
    }
  }

  const getRoleDashboard = (role: string) => {
    switch (role) {
      case 'client': return '/in-need'
      case 'donor': return '/donate'
      case 'org': return '/org/dashboard'
      default: return '/'
    }
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <Home className="w-6 h-6 text-purple-600" />
            <span className="text-xl font-bold text-gray-900">NeighborNet</span>
          </Link>

          {/* Auth Status */}
          <div className="flex items-center gap-4">
            {loading ? (
              <div className="h-9 w-24 bg-gray-100 rounded animate-pulse" />
            ) : user ? (
              <div className="relative">
                {/* User Button */}
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  {(() => {
                    const { icon: Icon, color, label } = getRoleDisplay(user.role)
                    return (
                      <>
                        <Icon className={`w-5 h-5 ${color}`} />
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-medium text-gray-900">{user.email}</span>
                          <span className={`text-xs ${color} font-semibold`}>{label}</span>
                        </div>
                      </>
                    )
                  })()}
                </button>

                {/* Dropdown Menu */}
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{user.email}</p>
                        <p className={`text-xs ${getRoleDisplay(user.role).color} font-semibold mt-1`}>
                          {getRoleDisplay(user.role).label}
                        </p>
                      </div>

                      <Link
                        href={getRoleDashboard(user.role)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                        onClick={() => setShowUserMenu(false)}
                      >
                        {user.role === 'org' ? 'Dashboard' : 'Browse'}
                      </Link>

                      <Link
                        href="/auth/role"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition border-t border-gray-100"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <div className="flex items-center gap-2">
                          <RefreshCw className="w-4 h-4" />
                          Switch Role
                        </div>
                      </Link>

                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition flex items-center gap-2 border-t border-gray-100"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="inline-flex items-center justify-center rounded-lg font-medium transition-colors px-3 py-1.5 text-sm border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center rounded-lg font-medium transition-colors px-3 py-1.5 text-sm bg-orange-600 text-white hover:bg-orange-700"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
