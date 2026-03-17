'use client'

import Link from 'next/link'
import { Tent, Bell } from 'lucide-react'

export default function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 bg-gray-950/95 backdrop-blur border-b border-gray-800">
      <div className="flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-1.5 font-bold text-lg text-white">
          <Tent className="text-orange-400" size={20} />
          <span>VanLife<span className="text-orange-400">Hub</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <button className="relative p-2 text-gray-400">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-400 rounded-full" />
          </button>
          <Link
            href="/pricing"
            className="px-3 py-1.5 text-xs font-bold bg-orange-500 text-white rounded-full"
          >
            無料開始
          </Link>
        </div>
      </div>
    </header>
  )
}
