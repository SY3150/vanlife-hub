import { VisitorType } from '@/types'

export const visitorConfig: Record<VisitorType, {
  label: string
  color: string
  bg: string
  border: string
  dot: string
  emoji: string
}> = {
  freelance: {
    label: 'フリーランス',
    color: 'text-red-400',
    bg: 'bg-red-500/15',
    border: 'border-red-500/30',
    dot: 'bg-red-400',
    emoji: '💼',
  },
  traveler: {
    label: '旅人',
    color: 'text-green-400',
    bg: 'bg-green-500/15',
    border: 'border-green-500/30',
    dot: 'bg-green-400',
    emoji: '🌿',
  },
  family: {
    label: 'ファミリー',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/15',
    border: 'border-yellow-500/30',
    dot: 'bg-yellow-400',
    emoji: '👨‍👩‍👧',
  },
  nomad: {
    label: 'ノマド',
    color: 'text-blue-400',
    bg: 'bg-blue-500/15',
    border: 'border-blue-500/30',
    dot: 'bg-blue-400',
    emoji: '🌐',
  },
  corporate: {
    label: '企業研修',
    color: 'text-purple-400',
    bg: 'bg-purple-500/15',
    border: 'border-purple-500/30',
    dot: 'bg-purple-400',
    emoji: '🏢',
  },
}
