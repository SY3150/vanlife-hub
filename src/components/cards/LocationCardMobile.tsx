import Image from 'next/image'
import { Location } from '@/types'
import { visitorConfig } from '@/lib/visitor-config'
import { Wifi, Zap, Star, Flame, Waves, TreePine, Volume2, ChevronRight } from 'lucide-react'

const facilityLabels: Record<string, string> = {
  abandoned_school: '廃校',
  temple: '寺院',
  campsite: 'キャンプ場',
  onsen: '温泉',
  golf_course: '旧ゴルフ場',
}

function timeAgo(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}分前`
  return `${Math.floor(mins / 60)}時間前`
}

function wifiColor(speed: number | null) {
  if (!speed) return 'text-gray-500'
  if (speed >= 100) return 'text-green-400'
  if (speed >= 30) return 'text-yellow-400'
  return 'text-red-400'
}

interface Props {
  location: Location
}

export default function LocationCardMobile({ location }: Props) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 active:scale-[0.98] transition-transform">
      {/* Image */}
      <div className="relative h-44">
        <Image
          src={location.image_url}
          alt={location.name}
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <span className="px-2 py-1 text-xs font-medium bg-gray-950/80 text-gray-200 rounded-full backdrop-blur">
            {facilityLabels[location.facility_type]}
          </span>
          {location.is_premium && (
            <span className="px-2 py-1 text-xs font-bold bg-orange-500 text-white rounded-full">
              PREMIUM
            </span>
          )}
        </div>

        {/* Bottom overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">{location.prefecture}</p>
              <h3 className="text-base font-bold text-white leading-tight">{location.name}</h3>
            </div>
            <div className="flex items-center gap-1 bg-gray-950/70 border border-gray-700/50 rounded-full px-2 py-0.5 backdrop-blur">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-gray-200 font-medium">{location.current_visitors}人</span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* 滞在者タイプ — カラーバッジ */}
        {location.visitor_breakdown.length > 0 && (
          <div className="mb-4">
            <p className="text-[10px] text-gray-500 font-medium mb-2 uppercase tracking-wide">今ここにいる人</p>
            <div className="flex flex-wrap gap-1.5">
              {location.visitor_breakdown.map(({ type, count }) => {
                const cfg = visitorConfig[type]
                return (
                  <div
                    key={type}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${cfg.bg} ${cfg.border} ${cfg.color}`}
                  >
                    <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                    <span>{cfg.emoji} {cfg.label}</span>
                    <span className="opacity-70">×{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1.5 flex-1">
            <Wifi size={14} className={wifiColor(location.wifi_speed)} />
            <span className={`text-sm font-mono font-semibold ${wifiColor(location.wifi_speed)}`}>
              {location.wifi_speed ? `${location.wifi_speed}Mbps` : 'WiFiなし'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={11} className={i <= location.toilet_rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'} />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Zap size={13} className={location.has_power ? 'text-yellow-400' : 'text-gray-600'} />
            <span className={`text-xs ${location.has_power ? 'text-yellow-400' : 'text-gray-600'}`}>電源</span>
          </div>
        </div>

        {/* Feature Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {location.has_bonfire && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-orange-500/10 text-orange-400 text-xs rounded-full border border-orange-500/20">
              <Flame size={9} /> 焚き火
            </span>
          )}
          {location.has_sauna && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20">
              <Waves size={9} /> サウナ
            </span>
          )}
          {location.has_playground && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-green-500/10 text-green-400 text-xs rounded-full border border-green-500/20">
              <TreePine size={9} /> 子供遊具
            </span>
          )}
          {location.has_quiet_zone && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-purple-500/10 text-purple-400 text-xs rounded-full border border-purple-500/20">
              <Volume2 size={9} /> 静音
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span>東京から{Math.floor(location.travel_time_from_tokyo/60)}h{location.travel_time_from_tokyo%60}m</span>
            <span>確認:{timeAgo(location.last_checked_at)}</span>
          </div>
          <div className="flex items-center gap-1">
            {location.price_addon
              ? <span className="text-xs text-orange-400 font-semibold">+¥{location.price_addon.toLocaleString()}</span>
              : <span className="text-xs text-green-400 font-semibold">無料</span>
            }
            <ChevronRight size={14} className="text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  )
}
