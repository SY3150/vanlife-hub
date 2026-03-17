export type FacilityType = 'abandoned_school' | 'temple' | 'campsite' | 'onsen' | 'golf_course'

export type PurposeType = 'work' | 'family' | 'solo'

export type VisitorType = 'freelance' | 'traveler' | 'family' | 'nomad' | 'corporate'

export interface VisitorPresence {
  type: VisitorType
  count: number
}

export interface EventItem {
  id: string
  title: string
  subtitle: string
  description: string
  host_name: string
  host_title: string
  host_avatar: string | null
  is_featured: boolean
  location_name: string
  location_prefecture: string
  date: string
  end_date: string | null
  capacity: number
  attendees: number
  price: number | null
  tags: string[]
  image_url: string
  event_type: 'talk' | 'workshop' | 'bonfire' | 'farming' | 'music' | 'yoga' | 'market'
}

export interface Location {
  id: string
  name: string
  description: string
  image_url: string
  prefecture: string
  address: string
  facility_type: FacilityType
  wifi_speed: number | null
  toilet_rating: number
  has_power: boolean
  has_bonfire: boolean
  has_sauna: boolean
  has_playground: boolean
  has_quiet_zone: boolean
  current_visitors: number
  visitor_breakdown: VisitorPresence[]
  last_checked_at: string
  price_addon: number | null
  is_premium: boolean
  purposes: PurposeType[]
  travel_time_from_tokyo: number
  lat: number
  lng: number
  created_at: string
}

export interface CommunityPost {
  id: string
  user_id: string
  location_id: string | null
  location_name: string | null
  content: string
  post_type: 'bonfire' | 'event' | 'checkin' | 'general'
  event_date: string | null
  attendees_count: number
  created_at: string
  user: {
    name: string
    avatar_url: string | null
  }
}

export interface UserProfile {
  id: string
  email: string
  name: string
  avatar_url: string | null
  subscription_status: 'active' | 'trialing' | 'canceled' | 'none'
  subscription_end_at: string | null
  current_location_id: string | null
}
