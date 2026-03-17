import Image from 'next/image'
import { Location } from '@/types'
import { Wifi, Zap, Star, Users, Clock, Flame, Waves, TreePine, Volume2 } from 'lucide-react'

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
  const hrs = Math.floor(mins / 60)
  return `${hrs}時間前`
}

function wifiColor(speed: number | null): string {
  if (!speed) return 'text-gray-500'
  if (speed >= 100) return 'text-green-400'
  if (speed >= 30) return 'text-yellow-400'
  return 'text-red-400'
}

interface Props {
  location: Location
}

export default function LocationCard({ location }: Props) {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-500/50 transition-all hover:shadow-lg hover:shadow-orange-500/10 group cursor-pointer">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={location.image_url}
          alt={location.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2 py-1 text-xs font-medium bg-gray-950/80 text-gray-300 rounded-full backdrop-blur">
            {facilityLabels[location.facility_type]}
          </span>
          {location.is_premium && (
            <span className="px-2 py-1 text-xs font-semibold bg-orange-500/90 text-white rounded-full backdrop-blur">
              PREMIUM
            </span>
          )}
        </div>

        {/* Live visitors */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 bg-gray-950/80 rounded-full backdrop-blur">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <Users size={12} className="text-gray-300" />
          <span className="text-xs text-gray-300">{location.current_visitors}人滞在中</span>
        </div>

        {/* Prefecture */}
        <div className="absolute bottom-3 left-3 text-sm font-semibold text-white drop-shadow">
          {location.prefecture}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-white text-base leading-tight">{location.name}</h3>
          {location.price_addon && (
            <span className="text-xs text-orange-400 font-medium whitespace-nowrap ml-2">
              +¥{location.price_addon.toLocaleString()}
            </span>
          )}
        </div>
        <p className="text-gray-400 text-sm line-clamp-2 mb-4">{location.description}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4">
          {/* Wi-Fi */}
          <div className="flex items-center gap-1.5">
            <Wifi size={14} className={wifiColor(location.wifi_speed)} />
            <span className={`text-xs font-mono font-semibold ${wifiColor(location.wifi_speed)}`}>
              {location.wifi_speed ? `${location.wifi_speed}M` : 'なし'}
            </span>
          </div>

          {/* Toilet */}
          <div className="flex items-center gap-1">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => (
                <Star
                  key={i}
                  size={10}
                  className={i <= location.toilet_rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'}
                />
              ))}
            </div>
          </div>

          {/* Power */}
          <div className="flex items-center gap-1">
            <Zap size={14} className={location.has_power ? 'text-yellow-400' : 'text-gray-600'} />
            <span className={`text-xs ${location.has_power ? 'text-yellow-400' : 'text-gray-600'}`}>
              電源
            </span>
          </div>
        </div>

        {/* Feature Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {location.has_bonfire && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-orange-500/10 text-orange-400 text-xs rounded-full border border-orange-500/20">
              <Flame size={10} /> 焚き火OK
            </span>
          )}
          {location.has_sauna && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20">
              <Waves size={10} /> サウナ
            </span>
          )}
          {location.has_playground && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-green-500/10 text-green-400 text-xs rounded-full border border-green-500/20">
              <TreePine size={10} /> 子供遊具
            </span>
          )}
          {location.has_quiet_zone && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-purple-500/10 text-purple-400 text-xs rounded-full border border-purple-500/20">
              <Volume2 size={10} /> 静音
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-800">
          <div className="flex items-center gap-1">
            <Clock size={11} />
            <span>最終確認: {timeAgo(location.last_checked_at)}</span>
          </div>
          <span>東京から約{Math.floor(location.travel_time_from_tokyo / 60)}時間{location.travel_time_from_tokyo % 60}分</span>
        </div>
      </div>
    </div>
  )
}
