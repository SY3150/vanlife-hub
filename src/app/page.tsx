import Link from 'next/link'
import Image from 'next/image'
import { mockLocations, mockCommunityPosts } from '@/lib/mock-data'
import { ArrowRight, Tent, Wifi, Users, MapPin, Flame, Star } from 'lucide-react'

const facilityLabels: Record<string, string> = {
  abandoned_school: '廃校',
  temple: '寺院',
  campsite: 'キャンプ場',
  onsen: '温泉',
  golf_course: '旧ゴルフ場',
}

export default function HomePage() {
  const totalVisitors = mockLocations.reduce((sum, l) => sum + l.current_visitors, 0)
  const latestPost = mockCommunityPosts[0]

  return (
    <div className="min-h-screen bg-gray-950 pb-24">
      {/* Hero */}
      <section className="relative px-4 pt-10 pb-8 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-900/40 via-gray-950/80 to-gray-950" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-xs font-medium mb-5">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            今 {totalVisitors}人が全国で車中泊中
          </div>
          <h1 className="text-4xl font-black text-white mb-3 leading-tight">
            廃校・寺・温泉で<br />
            <span className="text-orange-400">自由な暮らし</span>を。
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            日本全国の空き施設をサブスクで使い放題。Wi-Fi・電源完備でリモートワークも、焚き火仲間も、全部ここにある。
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/explore"
              className="flex items-center justify-center gap-2 py-4 bg-orange-500 text-white font-bold text-base rounded-2xl shadow-lg shadow-orange-500/30 active:bg-orange-600 transition-colors"
            >
              拠点を探す <ArrowRight size={18} />
            </Link>
            <Link
              href="/pricing"
              className="flex items-center justify-center gap-2 py-4 bg-gray-800 text-white font-semibold text-base rounded-2xl border border-gray-700 active:bg-gray-700 transition-colors"
            >
              <Star size={16} className="text-orange-400" />
              無料で始める
            </Link>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="px-4 py-6 border-t border-gray-900">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Tent, title: '使い放題', desc: '廃校・寺・温泉' },
            { icon: Wifi, title: 'ワーク対応', desc: 'Wi-Fi・電源完備' },
            { icon: Users, title: 'コミュニティ', desc: '仲間と繋がる' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-gray-900 rounded-2xl p-3 text-center border border-gray-800">
              <div className="w-9 h-9 bg-orange-500/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Icon size={18} className="text-orange-400" />
              </div>
              <p className="text-white text-xs font-bold">{title}</p>
              <p className="text-gray-500 text-[10px] mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Locations - Horizontal Scroll */}
      <section className="py-6">
        <div className="flex items-center justify-between px-4 mb-4">
          <h2 className="text-base font-bold text-white">人気の拠点</h2>
          <Link href="/explore" className="flex items-center gap-1 text-orange-400 text-xs font-medium">
            すべて見る <ArrowRight size={12} />
          </Link>
        </div>
        <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar pb-2">
          {mockLocations.slice(0, 4).map(loc => (
            <Link href="/explore" key={loc.id} className="flex-shrink-0 w-52 bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 active:scale-95 transition-transform">
              <div className="relative h-32">
                <Image
                  src={loc.image_url}
                  alt={loc.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <span className="text-[10px] text-gray-400">{loc.prefecture}</span>
                  <p className="text-white text-xs font-bold leading-tight">{loc.name}</p>
                </div>
                <div className="absolute top-2 left-2">
                  <span className="px-1.5 py-0.5 text-[10px] bg-gray-950/80 text-gray-300 rounded-full">
                    {facilityLabels[loc.facility_type]}
                  </span>
                </div>
                {loc.is_premium && (
                  <div className="absolute top-2 right-2">
                    <span className="px-1.5 py-0.5 text-[10px] bg-orange-500 text-white rounded-full font-bold">PREMIUM</span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] text-gray-400">{loc.current_visitors}人滞在中</span>
                  </div>
                  {loc.price_addon
                    ? <span className="text-[10px] text-orange-400 font-semibold">+¥{loc.price_addon.toLocaleString()}</span>
                    : <span className="text-[10px] text-green-400 font-semibold">無料</span>
                  }
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Community Teaser */}
      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-white">コミュニティ</h2>
          <Link href="/community" className="flex items-center gap-1 text-orange-400 text-xs font-medium">
            もっと見る <ArrowRight size={12} />
          </Link>
        </div>
        {latestPost && (
          <Link href="/community" className="block bg-gray-900 border border-gray-800 rounded-2xl p-4 active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white font-bold text-sm">
                {latestPost.user.name[0]}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{latestPost.user.name}</p>
                {latestPost.location_name && (
                  <p className="text-gray-500 text-xs flex items-center gap-1">
                    <MapPin size={9} />{latestPost.location_name}
                  </p>
                )}
              </div>
              <div className="ml-auto">
                <span className="flex items-center gap-1 px-2 py-0.5 bg-orange-500/10 text-orange-400 text-[10px] rounded-full border border-orange-500/20">
                  <Flame size={9} /> 焚き火募集
                </span>
              </div>
            </div>
            <p className="text-gray-200 text-sm">{latestPost.content}</p>
          </Link>
        )}
      </section>

      {/* CTA Banner */}
      <section className="px-4 pt-4">
        <div className="relative bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl p-6 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 right-4 text-6xl">🔥</div>
          </div>
          <h2 className="text-xl font-black text-white mb-1">今日から始めよう</h2>
          <p className="text-orange-100 text-sm mb-4">無料トライアルで新しい旅を体験</p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-orange-600 font-bold text-sm rounded-xl active:scale-95 transition-transform"
          >
            無料で始める <ArrowRight size={16} />
          </Link>
          <p className="text-orange-200 text-xs mt-3">年間¥15,000 / いつでも解約OK</p>
        </div>
      </section>
    </div>
  )
}
