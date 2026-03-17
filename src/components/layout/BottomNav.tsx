'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Compass, Users, Tag, User } from 'lucide-react'

const navItems = [
  { href: '/explore', icon: Compass, label: '探す' },
  { href: '/community', icon: Users, label: 'コミュニティ' },
  { href: '/pricing', icon: Tag, label: '料金' },
  { href: '/auth', icon: User, label: 'マイページ' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur border-t border-gray-800 pb-safe">
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors ${
                active ? 'text-orange-400' : 'text-gray-500'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span className={`text-[10px] font-medium ${active ? 'text-orange-400' : 'text-gray-500'}`}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
