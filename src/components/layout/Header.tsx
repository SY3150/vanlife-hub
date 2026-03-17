'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Tent, Bell } from 'lucide-react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white">
          <Tent className="text-orange-400" size={24} />
          <span>VanLife<span className="text-orange-400">Hub</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          <Link href="/explore" className="hover:text-white transition-colors">拠点を探す</Link>
          <Link href="/community" className="hover:text-white transition-colors">コミュニティ</Link>
          <Link href="/pricing" className="hover:text-white transition-colors">料金</Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-orange-400 rounded-full" />
          </button>
          <Link
            href="/auth"
            className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
          >
            ログイン
          </Link>
          <Link
            href="/pricing"
            className="px-4 py-2 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-white rounded-lg transition-colors"
          >
            無料で始める
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-950 border-t border-gray-800 px-4 py-4 flex flex-col gap-4 text-sm">
          <Link href="/explore" className="text-gray-300 hover:text-white" onClick={() => setMenuOpen(false)}>拠点を探す</Link>
          <Link href="/community" className="text-gray-300 hover:text-white" onClick={() => setMenuOpen(false)}>コミュニティ</Link>
          <Link href="/pricing" className="text-gray-300 hover:text-white" onClick={() => setMenuOpen(false)}>料金</Link>
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-800">
            <Link href="/auth" className="text-center py-2 text-gray-300 border border-gray-700 rounded-lg">ログイン</Link>
            <Link href="/pricing" className="text-center py-2 font-semibold bg-orange-500 text-white rounded-lg">無料で始める</Link>
          </div>
        </div>
      )}
    </header>
  )
}
