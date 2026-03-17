import { Check, Tent, Zap, Users, MapPin, Star } from 'lucide-react'

const features = [
  '全国の拠点にアクセス（随時拡大中）',
  'コミュニティ機能（焚き火仲間募集など）',
  'リアルタイム混雑状況の確認',
  '拠点レビュー・チェックイン機能',
  'イベント参加優先権',
  'プレミアム拠点への割引アクセス',
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-950 pb-28">
      {/* Header */}
      <div className="px-4 pt-8 pb-6 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-xs font-medium mb-4">
          <Star size={11} fill="currentColor" /> 無料トライアルあり
        </div>
        <h1 className="text-2xl font-black text-white mb-2">シンプルな料金</h1>
        <p className="text-gray-400 text-sm">月1,250円で全国を旅しよう</p>
      </div>

      {/* Plan Card */}
      <div className="px-4 mb-6">
        <div className="relative bg-gray-900 border-2 border-orange-500 rounded-2xl p-6 shadow-xl shadow-orange-500/20">
          {/* Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-orange-500/5 to-transparent pointer-events-none" />

          <div className="flex items-center gap-2 mb-4">
            <Tent className="text-orange-400" size={22} />
            <span className="font-bold text-white">VanLife スタンダード</span>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-5xl font-black text-white">¥15,000</span>
            <span className="text-gray-400">/年</span>
          </div>
          <p className="text-xs text-gray-500 mb-6">月換算 約¥1,250</p>

          {/* Features */}
          <ul className="space-y-3 mb-6">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                <div className="w-5 h-5 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={11} className="text-orange-400" />
                </div>
                {f}
              </li>
            ))}
          </ul>

          {/* Trial Badge */}
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-3 mb-5 text-center">
            <p className="text-orange-400 font-bold text-sm">まずは無料トライアルでお試し</p>
            <p className="text-gray-500 text-xs mt-0.5">クレジットカード不要で開始</p>
          </div>

          {/* CTA */}
          <button className="w-full py-4 bg-orange-500 active:bg-orange-600 text-white font-bold text-base rounded-xl transition-colors shadow-lg shadow-orange-500/30">
            無料で始める
          </button>
        </div>
      </div>

      {/* Premium addon */}
      <div className="px-4 mb-6">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-yellow-400" />
            <h3 className="text-sm font-bold text-white">プレミアム拠点について</h3>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            温泉・サウナなど一部の特別な拠点は追加料金が発生します。
            サブスク会員は一般価格より割引された金額でご利用いただけます。
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 grid grid-cols-3 gap-3">
        {[
          { icon: MapPin, value: '6+', label: '拠点数', sub: '拡大中' },
          { icon: Users, value: '200+', label: '会員数', sub: '全国' },
          { icon: Tent, value: '¥0', label: '初期費用', sub: '解約自由' },
        ].map(({ icon: Icon, value, label, sub }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
            <Icon size={18} className="text-orange-400 mx-auto mb-2" />
            <div className="text-2xl font-black text-white leading-none mb-0.5">{value}</div>
            <div className="text-xs font-medium text-gray-300">{label}</div>
            <div className="text-[10px] text-gray-600 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
