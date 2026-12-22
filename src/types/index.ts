export type QueueStatus =
  | 'reserved'
  | 'waiting'
  | 'approaching'
  | 'called'
  | 'serving'
  | 'completed'
  | 'cancelled'
  | 'no_show'

export type QueueType = 'live' | 'scheduled' | 'walk_in' | 'priority' | 'department' | 'multi_counter'

export interface Organization {
  id: string
  name: string
  slug: string
  description: string
  logo_url?: string
  cover_url?: string
  category_id: string
  category?: Category
  contact_phone?: string
  website?: string
  status: 'active' | 'pending' | 'suspended'
  city?: string
  region?: string
  address?: string
  working_hours?: WorkingHours
  rating?: number
  review_count?: number
  branches_count?: number
  services_count?: number
  is_accepting?: boolean
  created_at: string
}

export interface Branch {
  id: string
  organization_id: string
  name: string
  address: string
  region: string
  city: string
  district?: string
  latitude?: number
  longitude?: number
  timezone: string
  working_hours: WorkingHours
  status: 'active' | 'inactive'
  created_at: string
}

export interface Service {
  id: string
  organization_id: string
  branch_id?: string
  name: string
  description?: string
  duration_minutes: number
  price?: number
  queue_type: QueueType
  capacity: number
  is_active: boolean
  created_at: string
}

export interface Appointment {
  id: string
  organization_id: string
  branch_id: string
  service_id: string
  public_reference: string
  visitor_name: string
  visitor_phone: string
  appointment_date: string
  appointment_time?: string
  queue_number: string
  status: QueueStatus
  tracking_token_hash: string
  checked_in_at?: string
  note?: string
  created_at: string
  updated_at: string
  organization?: Organization
  branch?: Branch
  service?: Service
}

export interface Category {
  id: string
  name_uz: string
  name_ru: string
  name_en: string
  icon: string
  is_active: boolean
}

export interface WorkingHours {
  mon?: string
  tue?: string
  wed?: string
  thu?: string
  fri?: string
  sat?: string
  sun?: string
}

export interface PlatformStats {
  organizations: number
  branches: number
  todayAppointments: number
  activeQueues: number
  completed: number
}
