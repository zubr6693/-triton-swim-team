export type SwimGroup = 'dolphins' | 'marlins' | 'stingrays'
export type MeetType  = 'in-house' | 'regional' | 'championship'
export type NewsCategory = 'Announcements' | 'Results' | 'Registration' | 'Coaching'
export type GalleryCategory = 'Competitions' | 'Practice' | 'Team' | 'Celebrations'
export type RegistrationStatus = 'pending' | 'confirmed' | 'waitlisted'

export interface Meet {
  id:         string
  name:       string
  date:       string        // ISO date string
  type:       MeetType
  location:   string
  groups:     SwimGroup[]   // e.g. ['marlins', 'stingrays']
  notes:      string | null
  created_at: string
}

export interface MeetResult {
  id:                string
  swimmer_name:      string
  swim_group:        SwimGroup
  meet_id:           string
  meet_name:         string
  event:             string
  time:              string   // e.g. '0:58.34'
  place:             number   // 1, 2, 3 …
  is_personal_best:  boolean
  created_at:        string
}

export interface ClubRecord {
  id:          string
  event:       string
  swim_group:  SwimGroup
  swimmer_name: string
  time:        string
  year:        number
}

export interface NewsArticle {
  id:           string
  slug:         string
  title:        string
  excerpt:      string
  body:         string | null
  category:     NewsCategory
  image_url:    string
  read_time:    string
  featured:     boolean
  published_at: string
}

export interface GalleryPhoto {
  id:         string
  src:        string
  alt:        string
  category:   GalleryCategory
  created_at: string
}

export interface Registration {
  id:               string
  swimmer_first:    string
  swimmer_last:     string
  swimmer_age:      number
  dob:              string
  group_preference: string
  experience:       string | null
  parent_name:      string
  email:            string
  phone:            string
  referral:         string | null
  message:          string | null
  status:           RegistrationStatus
  created_at:       string
}

export type RegistrationInsert = Omit<Registration, 'id' | 'status' | 'created_at'>
