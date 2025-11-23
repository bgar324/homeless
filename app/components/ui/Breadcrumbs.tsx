'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href: string
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[]
  className?: string
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  const pathname = usePathname()

  // Auto-generate breadcrumbs from pathname if items not provided
  const breadcrumbs = items || generateBreadcrumbs(pathname)

  return (
    <nav className={`flex items-center space-x-2 text-sm ${className}`} aria-label="Breadcrumb">
      <Link
        href="/"
        className="text-gray-500 hover:text-gray-700 transition-colors"
        aria-label="Home"
      >
        <Home className="w-4 h-4" />
      </Link>

      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1

        return (
          <div key={item.href} className="flex items-center space-x-2">
            <ChevronRight className="w-4 h-4 text-gray-400" />
            {isLast ? (
              <span className="font-medium text-gray-900" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                {item.label}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}

function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split('/').filter(Boolean)
  const breadcrumbs: BreadcrumbItem[] = []

  // Build cumulative path
  let currentPath = ''

  segments.forEach((segment, index) => {
    currentPath += `/${segment}`

    // Create label from segment
    const label = formatSegmentLabel(segment, segments, index)

    breadcrumbs.push({
      label,
      href: currentPath,
    })
  })

  return breadcrumbs
}

function formatSegmentLabel(segment: string, allSegments: string[], index: number): string {
  // Handle special cases
  const labelMap: Record<string, string> = {
    'org': 'Organization',
    'dashboard': 'Dashboard',
    'needs': 'Donation Needs',
    'services': 'Services',
    'profile': 'Profile',
    'new': 'New',
    'donate': 'Donate',
    'in-need': 'Find Resources',
    'auth': 'Authentication',
    'login': 'Sign In',
    'signup': 'Sign Up',
    'role': 'Select Role',
  }

  // Use mapped label if available
  if (labelMap[segment]) {
    return labelMap[segment]
  }

  // Check if it's a dynamic segment (UUID pattern)
  if (segment.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)) {
    // Look at parent segment to determine what this ID represents
    if (index > 0) {
      const parentSegment = allSegments[index - 1]
      if (parentSegment === 'donate') return 'Donation Details'
      if (parentSegment === 'needs') return 'Need Details'
      if (parentSegment === 'services') return 'Service Details'
      if (parentSegment === 'in-need') return 'Service Details'
    }
    return 'Details'
  }

  // Default: capitalize and replace dashes with spaces
  return segment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
