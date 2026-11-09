-- ============================================
-- SUPABASE DATABASE SETUP FOR MUSIC APP
-- ============================================
-- Run this SQL in Supabase Dashboard -> SQL Editor
-- ============================================

-- 1. Create USERS table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create SONGS table
CREATE TABLE IF NOT EXISTS songs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  mood TEXT NOT NULL,
  instrument TEXT NOT NULL,
  duration TEXT,
  description TEXT,
  image TEXT,
  file_path TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create FAVORITES table
CREATE TABLE IF NOT EXISTS favorites (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  song_id INTEGER REFERENCES songs(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, song_id)
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- 5. Create RLS Policies

-- Users table policies
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Songs table policies (public read access for all authenticated users)
CREATE POLICY "Authenticated users can view songs" ON songs
  FOR SELECT TO authenticated USING (true);

-- Favorites table policies
CREATE POLICY "Users can view own favorites" ON favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add own favorites" ON favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites" ON favorites
  FOR DELETE USING (auth.uid() = user_id);

-- 6. Insert sample songs data
INSERT INTO songs (title, artist, mood, instrument, duration, description, image, file_path) VALUES
('Happy Piano Melody', 'John Doe', 'Happy', 'Piano', '3:45', 'A cheerful piano melody to brighten your day', 'https://images.unsplash.com/photo-1507838153414-b4b713384ebd?w=400', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'),
('Sad Guitar Blues', 'Jane Smith', 'Sad', 'Guitar', '4:20', 'Emotional guitar piece for reflective moments', 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'),
('Chill Flute Dreams', 'Mike Johnson', 'Chill', 'Flute', '3:10', 'Relaxing flute music for meditation', 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'),
('Focus Violin Suite', 'Sarah Williams', 'Focus', 'Violin', '5:00', 'Concentrated violin composition for work', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'),
('Energetic Rock', 'Tom Brown', 'Happy', 'Guitar', '3:30', 'Upbeat rock music to boost energy', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3');

-- 7. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_song_id ON favorites(song_id);
CREATE INDEX IF NOT EXISTS idx_songs_mood ON songs(mood);
CREATE INDEX IF NOT EXISTS idx_songs_instrument ON songs(instrument);

-- 8. Create a function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, username)
  VALUES (new.id, split_part(new.email, '@', 1));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 9. Create trigger to call the function on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ============================================
-- SETUP COMPLETE!
-- ============================================
