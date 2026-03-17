'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'

export interface Filters {
  search: string
  prefecture: string
  facilityType: string
  purpose: string
  maxTravelTime: number
  hasBonfire: boolean
  hasSauna: boolean
  hasPlayground: boolean
  hasQuietZone: boolean
  hasPower: boolean
}

const defaultFilters: Filters = {
  search: '',
  prefecture: '',
  facilityType: '',
  purpose: '',
  maxTravelTime: 999,
  hasBonfire: false,
  hasSauna: false,
  hasPlayground: false,
  hasQuietZone: false,
  hasPower: false,
}

const prefectures = ['北海道', '東北', '関東', '中部', '近畿', '中国', '四国', '九州']
const facilityTypes = [
  { value: 'abandoned_school', label: '廃校' },
  { value: 'temple', label: '寺院' },
  { value: 'campsite', label: 'キャンプ場' },
  { value: 'onsen', label: '温泉' },
  { value: 'golf_course', label: '旧ゴルフ場' },
]
const purposes = [
  { value: 'work', label: 'ワーク' },
  { value: 'family', label: 'ファミリー' },
  { value: 'solo', label: 'ソロ' },
]
const travelTimes = [
  { value: 60, label: '1時間以内' },
  { value: 120, label: '2時間以内' },
  { value: 180, label: '3時間以内' },
  { value: 999, label: '全国' },
]

interface Props {
  filters: Filters
  onChange: (filters: Filters) => void
}

export default function FilterBar({ filters, onChange }: Props) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const set = (partial: Partial<Filters>) => onChange({ ...filters, ...partial })

  const hasActiveFilters =
    filters.prefecture || filters.facilityType || filters.purpose ||
    filters.maxTravelTime < 999 || filters.hasBonfire || filters.hasSauna ||
    filters.hasPlayground || filters.hasQuietZone || filters.hasPower

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="拠点名、地域で検索..."
          value={filters.search}
          onChange={e => set({ search: e.target.value })}
          className="w-full pl-9 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
        />
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {/* Prefecture */}
        <select
          value={filters.prefecture}
          onChange={e => set({ prefecture: e.target.value })}
          className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 focus:outline-none focus:border-orange-500"
        >
          <option value="">全地域</option>
          {prefectures.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {/* Facility Type */}
        <select
          value={filters.facilityType}
          onChange={e => set({ facilityType: e.target.value })}
          className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 focus:outline-none focus:border-orange-500"
        >
          <option value="">施設タイプ</option>
          {facilityTypes.map(f => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>

        {/* Purpose */}
        <select
          value={filters.purpose}
          onChange={e => set({ purpose: e.target.value })}
          className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 focus:outline-none focus:border-orange-500"
        >
          <option value="">目的</option>
          {purposes.map(p => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>

        {/* Travel Time */}
        <select
          value={filters.maxTravelTime}
          onChange={e => set({ maxTravelTime: Number(e.target.value) })}
          className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 focus:outline-none focus:border-orange-500"
        >
          {travelTimes.map(t => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>

        {/* Advanced Toggle */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border transition-colors ${
            showAdvanced
              ? 'bg-orange-500/10 border-orange-500/50 text-orange-400'
              : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-600'
          }`}
        >
          <SlidersHorizontal size={14} />
          こだわり条件
        </button>

        {/* Clear */}
        {hasActiveFilters && (
          <button
            onClick={() => onChange(defaultFilters)}
            className="flex items-center gap-1 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <X size={14} /> クリア
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-800">
          {[
            { key: 'hasBonfire', label: '🔥 焚き火OK' },
            { key: 'hasSauna', label: '🧖 サウナあり' },
            { key: 'hasPlayground', label: '🌳 子供遊具' },
            { key: 'hasQuietZone', label: '🔇 静音エリア' },
            { key: 'hasPower', label: '⚡ 電源あり' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => set({ [key]: !filters[key as keyof Filters] } as Partial<Filters>)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                filters[key as keyof Filters]
                  ? 'bg-orange-500/10 border-orange-500/50 text-orange-400'
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
