'use client'

import { useState, useMemo } from 'react'
import { mockLocations } from '@/lib/mock-data'
import LocationCardMobile from '@/components/cards/LocationCardMobile'
import { Search, SlidersHorizontal, X, Flame, Waves, TreePine, Volume2, Zap, MapPin } from 'lucide-react'

type FacilityFilter = '' | 'abandoned_school' | 'temple' | 'campsite' | 'onsen' | 'golf_course'
type PurposeFilter = '' | 'work' | 'family' | 'solo'

export default function ExplorePage() {
  const [search, setSearch] = useState('')
  const [facility, setFacility] = useState<FacilityFilter>('')
  const [purpose, setPurpose] = useState<PurposeFilter>('')
  const [maxTime, setMaxTime] = useState(999)
  const [showFilters, setShowFilters] = useState(false)
  const [bonfire, setBonfire] = useState(false)
  const [sauna, setSauna] = useState(false)
  const [playground, setPlayground] = useState(false)
  const [quietZone, setQuietZone] = useState(false)
  const [power, setPower] = useState(false)

  const filtered = useMemo(() => {
    return mockLocations.filter(loc => {
      if (search && !loc.name.includes(search) && !loc.prefecture.includes(search)) return false
      if (facility && loc.facility_type !== facility) return false
      if (purpose && !loc.purposes.includes(purpose as 'work' | 'family' | 'solo')) return false
      if (loc.travel_time_from_tokyo > maxTime) return false
      if (bonfire && !loc.has_bonfire) return false
      if (sauna && !loc.has_sauna) return false
      if (playground && !loc.has_playground) return false
      if (quietZone && !loc.has_quiet_zone) return false
      if (power && !loc.has_power) return false
      return true
    })
  }, [search, facility, purpose, maxTime, bonfire, sauna, playground, quietZone, power])

  const totalVisitors = mockLocations.reduce((s, l) => s + l.current_visitors, 0)
  const hasActiveFilters = facility || purpose || maxTime < 999 || bonfire || sauna || playground || quietZone || power

  const facilityOptions = [
    { value: '', label: 'すべて' },
    { value: 'abandoned_school', label: '廃校' },
    { value: 'temple', label: '寺院' },
    { value: 'campsite', label: 'キャンプ' },
    { value: 'onsen', label: '温泉' },
    { value: 'golf_course', label: '旧ゴルフ場' },
  ]
  const purposeOptions = [
    { value: '', label: 'すべて' },
    { value: 'work', label: 'ワーク' },
    { value: 'family', label: 'ファミリー' },
    { value: 'solo', label: 'ソロ' },
  ]
  const timeOptions = [
    { value: 60, label: '1h以内' },
    { value: 120, label: '2h以内' },
    { value: 240, label: '4h以内' },
    { value: 999, label: '全国' },
  ]

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Sticky Search Bar */}
      <div className="sticky top-14 z-30 bg-gray-950/95 backdrop-blur px-4 pt-3 pb-2 border-b border-gray-900">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="拠点名、都道府県..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2.5 bg-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              hasActiveFilters
                ? 'bg-orange-500 text-white'
                : 'bg-gray-800 text-gray-300'
            }`}
          >
            <SlidersHorizontal size={16} />
            {hasActiveFilters ? 'ON' : 'フィルター'}
          </button>
        </div>

        {/* Filter Drawer */}
        {showFilters && (
          <div className="mt-3 space-y-4 pb-2">
            {/* Facility */}
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">施設タイプ</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {facilityOptions.map(o => (
                  <button
                    key={o.value}
                    onClick={() => setFacility(o.value as FacilityFilter)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      facility === o.value
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-gray-800 border-gray-700 text-gray-300'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Purpose */}
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">目的</p>
              <div className="flex gap-2">
                {purposeOptions.map(o => (
                  <button
                    key={o.value}
                    onClick={() => setPurpose(o.value as PurposeFilter)}
                    className={`flex-1 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      purpose === o.value
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-gray-800 border-gray-700 text-gray-300'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Travel Time */}
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">東京からの所要時間</p>
              <div className="flex gap-2">
                {timeOptions.map(o => (
                  <button
                    key={o.value}
                    onClick={() => setMaxTime(o.value)}
                    className={`flex-1 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      maxTime === o.value
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-gray-800 border-gray-700 text-gray-300'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Tags */}
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">こだわり条件</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'bonfire', label: '焚き火', icon: Flame, state: bonfire, set: setBonfire },
                  { key: 'sauna', label: 'サウナ', icon: Waves, state: sauna, set: setSauna },
                  { key: 'playground', label: '子供遊具', icon: TreePine, state: playground, set: setPlayground },
                  { key: 'quietZone', label: '静音', icon: Volume2, state: quietZone, set: setQuietZone },
                  { key: 'power', label: '電源', icon: Zap, state: power, set: setPower },
                ].map(({ key, label, icon: Icon, state, set }) => (
                  <button
                    key={key}
                    onClick={() => set(!state)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      state
                        ? 'bg-orange-500/10 border-orange-500/50 text-orange-400'
                        : 'bg-gray-800 border-gray-700 text-gray-400'
                    }`}
                  >
                    <Icon size={12} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={() => {
                  setFacility(''); setPurpose(''); setMaxTime(999)
                  setBonfire(false); setSauna(false); setPlayground(false)
                  setQuietZone(false); setPower(false)
                }}
                className="flex items-center gap-1 text-xs text-gray-400"
              >
                <X size={12} /> フィルターをクリア
              </button>
            )}
          </div>
        )}
      </div>

      {/* Live status */}
      <div className="px-4 py-3 flex items-center justify-between">
        <p className="text-sm text-gray-400">
          <span className="text-white font-semibold">{filtered.length}</span>件の拠点
        </p>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 font-medium">{totalVisitors}人</span>が滞在中
        </div>
      </div>

      {/* Card List */}
      <div className="px-4 pb-28 space-y-4">
        {filtered.length > 0 ? (
          filtered.map(loc => (
            <LocationCardMobile key={loc.id} location={loc} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-gray-600">
            <MapPin size={40} className="mb-3 opacity-40" />
            <p className="font-medium">条件に合う拠点がありません</p>
            <p className="text-sm mt-1">フィルターを変更してください</p>
          </div>
        )}
      </div>
    </div>
  )
}
