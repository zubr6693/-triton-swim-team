import { getSupabaseClient } from './client'
import type {
  Meet, MeetResult, ClubRecord, NewsArticle, GalleryPhoto, RegistrationInsert
} from './types'

// ─── Meets ────────────────────────────────────────────────────────────────────

export async function getUpcomingMeets(): Promise<Meet[]> {
  const sb = getSupabaseClient()
  if (!sb) return []

  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await sb
    .from('meets')
    .select('*')
    .gte('date', today)
    .order('date', { ascending: true })
    .limit(10)

  if (error) { console.error('getUpcomingMeets:', error.message); return [] }
  return data ?? []
}

// ─── Results ─────────────────────────────────────────────────────────────────

export async function getSeasonResults(limit = 12): Promise<MeetResult[]> {
  const sb = getSupabaseClient()
  if (!sb) return []

  const { data, error } = await sb
    .from('meet_results')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) { console.error('getSeasonResults:', error.message); return [] }
  return data ?? []
}

export async function getClubRecords(): Promise<ClubRecord[]> {
  const sb = getSupabaseClient()
  if (!sb) return []

  const { data, error } = await sb
    .from('club_records')
    .select('*')
    .order('swim_group', { ascending: true })

  if (error) { console.error('getClubRecords:', error.message); return [] }
  return data ?? []
}

// ─── News ─────────────────────────────────────────────────────────────────────

export async function getNewsArticles(limit = 20): Promise<NewsArticle[]> {
  const sb = getSupabaseClient()
  if (!sb) return []

  const { data, error } = await sb
    .from('news')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) { console.error('getNewsArticles:', error.message); return [] }
  return data ?? []
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
  const sb = getSupabaseClient()
  if (!sb) return null

  const { data, error } = await sb
    .from('news')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) return null
  return data
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

export async function getGalleryPhotos(): Promise<GalleryPhoto[]> {
  const sb = getSupabaseClient()
  if (!sb) return []

  const { data, error } = await sb
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) { console.error('getGalleryPhotos:', error.message); return [] }
  return data ?? []
}

// ─── Registrations ────────────────────────────────────────────────────────────

export async function submitRegistration(
  values: RegistrationInsert
): Promise<{ success: boolean; error?: string }> {
  const sb = getSupabaseClient()
  if (!sb) return { success: false, error: 'Database not configured' }

  const { error } = await sb
    .from('registrations')
    .insert([values])

  if (error) {
    console.error('submitRegistration:', error.message)
    return { success: false, error: error.message }
  }
  return { success: true }
}
