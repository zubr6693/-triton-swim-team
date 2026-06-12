-- ============================================================
-- Triton Swim Team — Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ── Meets ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS meets (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  date        DATE NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('in-house', 'regional', 'championship')),
  location    TEXT NOT NULL,
  groups      TEXT[] NOT NULL DEFAULT '{}',  -- e.g. {'marlins','stingrays'}
  notes       TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- ── Meet Results ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS meet_results (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  swimmer_name     TEXT NOT NULL,
  swim_group       TEXT NOT NULL CHECK (swim_group IN ('dolphins','marlins','stingrays')),
  meet_id          UUID REFERENCES meets(id) ON DELETE SET NULL,
  meet_name        TEXT NOT NULL,
  event            TEXT NOT NULL,
  time             TEXT NOT NULL,
  place            INT NOT NULL,
  is_personal_best BOOLEAN DEFAULT false,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- ── Club Records ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS club_records (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event        TEXT NOT NULL,
  swim_group   TEXT NOT NULL CHECK (swim_group IN ('dolphins','marlins','stingrays')),
  swimmer_name TEXT NOT NULL,
  time         TEXT NOT NULL,
  year         INT NOT NULL
);

-- ── News ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS news (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL,
  body         TEXT,
  category     TEXT NOT NULL CHECK (category IN ('Announcements','Results','Registration','Coaching')),
  image_url    TEXT NOT NULL,
  read_time    TEXT NOT NULL DEFAULT '3 min read',
  featured     BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ DEFAULT now()
);

-- ── Gallery ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS gallery (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  src        TEXT NOT NULL,
  alt        TEXT NOT NULL,
  category   TEXT NOT NULL CHECK (category IN ('Competitions','Practice','Team','Celebrations')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ── Registrations ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS registrations (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  swimmer_first    TEXT NOT NULL,
  swimmer_last     TEXT NOT NULL,
  swimmer_age      INT NOT NULL CHECK (swimmer_age BETWEEN 5 AND 18),
  dob              DATE NOT NULL,
  group_preference TEXT NOT NULL,
  experience       TEXT,
  parent_name      TEXT NOT NULL,
  email            TEXT NOT NULL,
  phone            TEXT NOT NULL,
  referral         TEXT,
  message          TEXT,
  status           TEXT NOT NULL DEFAULT 'pending'
                   CHECK (status IN ('pending','confirmed','waitlisted')),
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Row-Level Security
-- ============================================================

ALTER TABLE meets         ENABLE ROW LEVEL SECURITY;
ALTER TABLE meet_results  ENABLE ROW LEVEL SECURITY;
ALTER TABLE club_records  ENABLE ROW LEVEL SECURITY;
ALTER TABLE news          ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery       ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Public can read meets, results, records, news, gallery
CREATE POLICY "public read meets"        ON meets        FOR SELECT USING (true);
CREATE POLICY "public read results"      ON meet_results FOR SELECT USING (true);
CREATE POLICY "public read records"      ON club_records FOR SELECT USING (true);
CREATE POLICY "public read news"         ON news         FOR SELECT USING (true);
CREATE POLICY "public read gallery"      ON gallery      FOR SELECT USING (true);

-- Anyone can submit a registration (anon key)
CREATE POLICY "public insert registrations"
  ON registrations FOR INSERT WITH CHECK (true);

-- Only authenticated users (admin) can read registrations
CREATE POLICY "auth read registrations"
  ON registrations FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================
-- Seed Data
-- ============================================================

-- Meets
INSERT INTO meets (name, date, type, location, groups) VALUES
  ('Triton Time Trials',   '2026-06-21', 'in-house',    'Aquatic Center, Pool A',        ARRAY['dolphins','marlins','stingrays']),
  ('Summer Sprint Series', '2026-07-08', 'regional',    'Riverside Aquatics Complex',    ARRAY['marlins','stingrays']),
  ('Junior Championships', '2026-07-19', 'championship','Metro Aquatic Center',          ARRAY['stingrays']),
  ('End-of-Season Gala',   '2026-08-03', 'in-house',    'Aquatic Center, Pool A',        ARRAY['dolphins','marlins','stingrays']),
  ('Regional Qualifier',   '2026-08-24', 'regional',    'TBC',                           ARRAY['stingrays']);

-- Meet results
INSERT INTO meet_results (swimmer_name, swim_group, meet_name, event, time, place, is_personal_best) VALUES
  ('Ethan Carter',  'stingrays', 'Junior Championships 2025', '100m Butterfly',    '0:58.34', 1, true),
  ('Sofia Reyes',   'stingrays', 'Regional Qualifier 2025',   '200m Freestyle',    '2:05.12', 2, true),
  ('Liam Johnson',  'marlins',   'Summer Sprint Series 2025', '50m Backstroke',    '0:32.88', 1, true),
  ('Ava Williams',  'marlins',   'Summer Sprint Series 2025', '100m Breaststroke', '1:22.44', 3, false),
  ('Noah Thompson', 'dolphins',  'Triton Time Trials 2025',   '25m Freestyle',     '0:19.11', 1, true),
  ('Emma Davis',    'stingrays', 'Junior Championships 2025', '400m IM',           '5:03.77', 2, true);

-- Club records
INSERT INTO club_records (event, swim_group, swimmer_name, time, year) VALUES
  ('50m Freestyle',     'stingrays', 'Ethan Carter',  '0:25.11', 2024),
  ('100m Butterfly',    'stingrays', 'Ethan Carter',  '0:57.88', 2025),
  ('200m Freestyle',    'marlins',   'Sofia Reyes',   '2:10.44', 2025),
  ('100m Breaststroke', 'marlins',   'Liam Johnson',  '1:18.22', 2025),
  ('25m Freestyle',     'dolphins',  'Noah Thompson', '0:18.55', 2025),
  ('50m Backstroke',    'dolphins',  'Emma Davis',    '0:38.01', 2024);

-- News articles
INSERT INTO news (slug, title, excerpt, category, image_url, read_time, featured, published_at) VALUES
  ('triton-earns-club-excellence-award-2025',
   'Triton Earns USA Swimming Club Excellence Award — Two Years Running',
   'For the second consecutive year, Triton has been recognized by USA Swimming for outstanding club development.',
   'Announcements',
   'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
   '4 min read', true,  '2025-05-28'),
  ('ethan-carter-regional-title',
   'Ethan Carter Claims Regional Title in 100m Butterfly',
   'Stingrays swimmer Ethan Carter posted a 0:57.88 — a new club record and a first-place finish.',
   'Results',
   'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80',
   '2 min read', false, '2025-05-12'),
  ('summer-registration-now-open',
   'Summer 2025 Registration Is Now Open',
   'All three groups have openings for the summer session. First session is free.',
   'Registration',
   'https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=600&q=80',
   '2 min read', false, '2025-04-25'),
  ('new-dryland-training-program',
   'New Dryland Strength Program Launches for Stingrays',
   'Coach Derek Walsh introduces a 12-week progressive dryland training block.',
   'Coaching',
   'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80',
   '3 min read', false, '2025-04-10'),
  ('5-swimmers-qualify-state',
   '5 Stingrays Qualify for State Championships',
   'Five of our Stingrays advance to the state meet — the most in club history.',
   'Results',
   'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80',
   '2 min read', false, '2025-03-20'),
  ('meet-coach-priya-nair',
   'Meet Coach Priya: The Heart of Our Dolphins & Marlins Program',
   'We sat down with Coach Priya Nair to talk about her philosophy and proudest moments.',
   'Coaching',
   'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
   '5 min read', false, '2025-03-05');

-- Gallery
INSERT INTO gallery (src, alt, category) VALUES
  ('https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80', 'Swimmer at competition',    'Competitions'),
  ('https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=800&q=80', 'Dolphins in practice',      'Practice'),
  ('https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',    'Stingray at the blocks',    'Competitions'),
  ('https://images.unsplash.com/photo-1565440962783-f87effdcbbde?w=800&q=80', 'Competition pool view',     'Competitions'),
  ('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80', 'Swimmer celebrates medal',  'Celebrations'),
  ('https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&q=80',    'Team on the podium',        'Team'),
  ('https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=800&q=80', 'Coach with swimmer',        'Practice'),
  ('https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',    'Coach Priya with Dolphins', 'Practice'),
  ('https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=800&q=80', 'Dryland training session',  'Practice'),
  ('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80', 'End-of-season celebration', 'Celebrations'),
  ('https://images.unsplash.com/photo-1544717684-1243da23b545?w=800&q=80',    'Relay team high five',      'Team'),
  ('https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80', 'Swimmer underwater',        'Practice');
