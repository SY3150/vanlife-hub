'use client'

import { useState } from 'react'
import { mockCommunityPosts, mockEvents, mockLocations } from '@/lib/mock-data'
import { visitorConfig } from '@/lib/visitor-config'
import { VisitorType } from '@/types'
import {
  Flame, Calendar, MapPin, Users, ChevronRight, Plus,
  Mic, Sprout, Music, Dumbbell, ShoppingBag, Star, Clock, Ticket
} from 'lucide-react'

const eventTypeConfig = {
  talk:     { icon: Mic,         label: 'トーク', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
  workshop: { icon: Dumbbell,    label: 'ワークショップ', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
  bonfire:  { icon: Flame,       label: '焚き火', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' },
  farming:  { icon: Sprout,      label: '農業体験', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30' },
  music:    { icon: Music,       label: '音楽', color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/30' },
  yoga:     { icon: Dumbbell,    label: '座禅・ヨガ', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' },
  market:   { icon: ShoppingBag, label: 'マーケット', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' },
}

const postTypeConfig = {
  bonfire: { label: '焚き火募集', icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
  event:   { label: '公式イベント', icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  checkin: { label: 'チェックイン', icon: MapPin, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  general: { label: '投稿', icon: Users, color: 'text-gray-400', bg: 'bg-gray-800 border-gray-700' },
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}分前`
  return `${Math.floor(mins / 60)}時間前`
}

function formatEventDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' })
}

function formatEventTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
}

function daysUntil(iso: string): number {
  return Math.ceil((new Date(iso).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
}

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'events' | 'posts' | 'members'>('events')

  const featuredEvent = mockEvents.find(e => e.is_featured)
  const otherEvents = mockEvents.filter(e => !e.is_featured)

  const tabs = [
    { key: 'events', label: '🎪 イベント' },
    { key: 'posts',  label: '💬 みんなの声' },
    { key: 'members',label: '👥 今いる人' },
  ] as const

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Tab bar */}
      <div className="sticky top-14 z-30 bg-gray-950/95 backdrop-blur border-b border-gray-900">
        <div className="flex px-4 py-2 gap-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === tab.key
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== EVENTS TAB ===== */}
      {activeTab === 'events' && (
        <div className="pb-28">
          {/* Featured Event — 大バナー */}
          {featuredEvent && (
            <div className="relative mx-4 mt-4 rounded-2xl overflow-hidden border-2 border-orange-500 shadow-xl shadow-orange-500/20">
              <div className="relative h-52">
                <img
                  src={featuredEvent.image_url}
                  alt={featuredEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />

                {/* 注目バッジ */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-orange-500 rounded-full">
                  <Star size={11} fill="white" className="text-white" />
                  <span className="text-xs font-black text-white">注目イベント</span>
                </div>

                <div className="absolute top-3 right-3">
                  <div className={`px-2 py-1 rounded-full border text-xs font-semibold ${
                    eventTypeConfig[featuredEvent.event_type].bg
                  } ${eventTypeConfig[featuredEvent.event_type].color}`}>
                    {eventTypeConfig[featuredEvent.event_type].label}
                  </div>
                </div>
              </div>

              <div className="p-4">
                <p className="text-orange-400 text-xs font-bold mb-1">{featuredEvent.subtitle}</p>
                <h2 className="text-xl font-black text-white mb-3 leading-tight">{featuredEvent.title}</h2>

                {/* Host */}
                <div className="flex items-center gap-3 mb-4 p-3 bg-gray-800/50 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black text-base flex-shrink-0">
                    {featuredEvent.host_name[0]}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{featuredEvent.host_name}</p>
                    <p className="text-gray-400 text-xs">{featuredEvent.host_title}</p>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">{featuredEvent.description}</p>

                {/* Meta info */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="flex items-center gap-2 bg-gray-800/50 rounded-xl p-2.5">
                    <Calendar size={14} className="text-orange-400" />
                    <div>
                      <p className="text-[10px] text-gray-500">開催日</p>
                      <p className="text-xs font-bold text-white">{formatEventDate(featuredEvent.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-800/50 rounded-xl p-2.5">
                    <MapPin size={14} className="text-orange-400" />
                    <div>
                      <p className="text-[10px] text-gray-500">場所</p>
                      <p className="text-xs font-bold text-white">{featuredEvent.location_prefecture}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-800/50 rounded-xl p-2.5">
                    <Users size={14} className="text-orange-400" />
                    <div>
                      <p className="text-[10px] text-gray-500">参加者</p>
                      <p className="text-xs font-bold text-white">{featuredEvent.attendees}/{featuredEvent.capacity}人</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-800/50 rounded-xl p-2.5">
                    <Clock size={14} className="text-orange-400" />
                    <div>
                      <p className="text-[10px] text-gray-500">残り</p>
                      <p className="text-xs font-bold text-orange-400">{daysUntil(featuredEvent.date)}日後</p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>定員まであと{featuredEvent.capacity - featuredEvent.attendees}人</span>
                    <span>{Math.round(featuredEvent.attendees / featuredEvent.capacity * 100)}%埋まり</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                      style={{ width: `${featuredEvent.attendees / featuredEvent.capacity * 100}%` }}
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {featuredEvent.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded-full">#{tag}</span>
                  ))}
                </div>

                <button className="w-full py-3.5 bg-orange-500 text-white font-black text-base rounded-xl shadow-lg shadow-orange-500/30 active:bg-orange-600 transition-colors">
                  {featuredEvent.price ? `¥${featuredEvent.price.toLocaleString()}で参加申込` : '無料で参加申込'}
                </button>
              </div>
            </div>
          )}

          {/* Other Events */}
          <div className="px-4 mt-6">
            <h3 className="text-base font-bold text-white mb-3">開催予定のイベント</h3>
            <div className="space-y-3">
              {otherEvents.map(event => {
                const typeCfg = eventTypeConfig[event.event_type as keyof typeof eventTypeConfig] ?? eventTypeConfig.talk
                const EventIcon = typeCfg.icon
                const fillRate = event.attendees / event.capacity
                const days = daysUntil(event.date)

                return (
                  <div key={event.id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
                    <div className="flex">
                      {/* Left image */}
                      <div className="relative w-28 flex-shrink-0">
                        <img
                          src={event.image_url}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-900/20" />
                      </div>

                      {/* Right content */}
                      <div className="flex-1 p-3">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold border ${typeCfg.bg} ${typeCfg.color}`}>
                            <EventIcon size={9} />{typeCfg.label}
                          </span>
                          {days <= 3 && (
                            <span className="px-1.5 py-0.5 bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-bold rounded-full">
                              あと{days}日
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-white leading-tight mb-1">{event.title}</h4>
                        <p className="text-[11px] text-gray-400 mb-2 line-clamp-1">{event.host_name} · {event.location_prefecture}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-[10px] text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar size={10} />{formatEventDate(event.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={10} />{event.attendees}/{event.capacity}
                            </span>
                          </div>
                          <span className={`text-xs font-bold ${event.price ? 'text-orange-400' : 'text-green-400'}`}>
                            {event.price ? `¥${event.price.toLocaleString()}` : '無料'}
                          </span>
                        </div>

                        {/* Mini progress */}
                        <div className="mt-2 h-1 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${fillRate > 0.8 ? 'bg-red-500' : 'bg-orange-500'}`}
                            style={{ width: `${fillRate * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-800 px-4 py-2.5 flex items-center justify-between">
                      <p className="text-[11px] text-gray-500 line-clamp-1 flex-1 mr-2">{event.subtitle}</p>
                      <button className="flex items-center gap-1 text-xs text-orange-400 font-bold flex-shrink-0">
                        <Ticket size={12} /> 参加 <ChevronRight size={11} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===== POSTS TAB ===== */}
      {activeTab === 'posts' && (
        <div className="px-4 pt-4 pb-32 space-y-4">
          {mockCommunityPosts.map(post => {
            const config = postTypeConfig[post.post_type]
            const Icon = config.icon
            return (
              <div key={post.id} className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                <div className="flex items-center gap-3 px-4 pt-4 pb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {post.user.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold text-sm">{post.user.name}</span>
                      <span className={`flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full border font-medium ${config.bg} ${config.color}`}>
                        <Icon size={9} />{config.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-0.5">
                      {post.location_name && <span className="flex items-center gap-0.5"><MapPin size={10} />{post.location_name}</span>}
                      <span>{timeAgo(post.created_at)}</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-3">
                  <p className="text-gray-100 text-sm leading-relaxed">{post.content}</p>
                </div>
                {post.event_date && (
                  <div className="mx-4 mb-3 flex items-center gap-2 bg-gray-800 rounded-xl px-3 py-2.5 text-xs text-gray-300">
                    <Calendar size={13} className="text-orange-400" />
                    {formatEventDate(post.event_date)} {formatEventTime(post.event_date)}
                  </div>
                )}
                <div className="flex border-t border-gray-800">
                  {post.attendees_count > 0 && (
                    <button className="flex items-center justify-center gap-1.5 flex-1 py-3 text-xs text-orange-400 font-semibold">
                      <Users size={13} />{post.attendees_count}人参加予定<ChevronRight size={12} />
                    </button>
                  )}
                  <button className="flex-1 py-3 text-xs text-gray-500 font-medium border-l border-gray-800 first:border-l-0">参加する</button>
                  <button className="flex-1 py-3 text-xs text-gray-500 font-medium border-l border-gray-800">コメント</button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ===== MEMBERS TAB ===== */}
      {activeTab === 'members' && (
        <div className="px-4 pt-4 pb-28">
          {/* 凡例 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 mb-5">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">タイプ別カラー凡例</p>
            <div className="grid grid-cols-1 gap-2">
              {(Object.entries(visitorConfig) as [VisitorType, typeof visitorConfig[VisitorType]][]).map(([type, cfg]) => (
                <div key={type} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border ${cfg.bg} ${cfg.border}`}>
                  <span className={`w-3 h-3 rounded-full flex-shrink-0 ${cfg.dot}`} />
                  <span className="text-base">{cfg.emoji}</span>
                  <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
                  <span className="text-gray-500 text-xs ml-auto">
                    {{
                      freelance: 'フリーランス・副業・ワーケーション',
                      traveler: '旅・観光・純粋に楽しむ',
                      family: 'ファミリー・子連れ',
                      nomad: 'デジタルノマド・移住検討',
                      corporate: '企業研修・チームビルディング',
                    }[type]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 拠点別の今いる人 */}
          <h3 className="text-base font-bold text-white mb-3">拠点別・今いる人</h3>
          <div className="space-y-3">
            {[...mockLocations].sort((a, b) => b.current_visitors - a.current_visitors).map(loc => (
              <div key={loc.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-500">{loc.prefecture}</p>
                    <p className="text-sm font-bold text-white">{loc.name}</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-green-400 font-bold">{loc.current_visitors}人</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {loc.visitor_breakdown.map(({ type, count }) => {
                    const cfg = visitorConfig[type]
                    return (
                      <div key={type} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${cfg.bg} ${cfg.border} ${cfg.color}`}>
                        <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        {cfg.emoji} {cfg.label} ×{count}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAB */}
      <button className="fixed bottom-20 right-4 w-14 h-14 bg-orange-500 rounded-full shadow-lg shadow-orange-500/40 flex items-center justify-center text-white z-40 active:scale-95 transition-transform">
        <Plus size={24} />
      </button>
    </div>
  )
}
