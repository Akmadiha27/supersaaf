
-- Add content_sections table for drag-and-drop website sections
CREATE TABLE IF NOT EXISTS content_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_name TEXT NOT NULL,
  section_type TEXT NOT NULL, -- 'hero', 'about', 'services', 'blog', 'instagram', 'founder_video'
  title TEXT,
  content TEXT,
  image_url TEXT,
  video_url TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  featured_image TEXT,
  author TEXT DEFAULT 'SuperSaaf Team',
  meta_title TEXT,
  meta_description TEXT,
  keywords TEXT,
  status TEXT DEFAULT 'draft', -- 'draft', 'published', 'archived'
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add instagram_posts table
CREATE TABLE IF NOT EXISTS instagram_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  instagram_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  post_url TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add founder_videos table
CREATE TABLE IF NOT EXISTS founder_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies
ALTER TABLE content_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE instagram_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE founder_videos ENABLE ROW LEVEL SECURITY;

-- Content sections policies
CREATE POLICY "Anyone can view active content sections" ON content_sections
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage content sections" ON content_sections
  FOR ALL USING (is_admin(auth.uid()));

-- Blog posts policies
CREATE POLICY "Anyone can view published blog posts" ON blog_posts
  FOR SELECT USING (status = 'published');

CREATE POLICY "Admins can manage blog posts" ON blog_posts
  FOR ALL USING (is_admin(auth.uid()));

-- Instagram posts policies
CREATE POLICY "Anyone can view active instagram posts" ON instagram_posts
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage instagram posts" ON instagram_posts
  FOR ALL USING (is_admin(auth.uid()));

-- Founder videos policies
CREATE POLICY "Anyone can view active founder videos" ON founder_videos
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage founder videos" ON founder_videos
  FOR ALL USING (is_admin(auth.uid()));

-- Add triggers for updated_at
CREATE TRIGGER update_content_sections_updated_at
  BEFORE UPDATE ON content_sections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_instagram_posts_updated_at
  BEFORE UPDATE ON instagram_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_founder_videos_updated_at
  BEFORE UPDATE ON founder_videos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some default content sections
INSERT INTO content_sections (section_name, section_type, title, content, display_order) VALUES
('hero', 'hero', 'Transform Your Cleaning Business', 'Revolutionary cleaning solutions for modern businesses', 1),
('about', 'about', 'About SuperSaaf', 'We provide comprehensive cleaning solutions that transform your business', 2),
('services', 'services', 'Our Services', 'Discover our range of professional cleaning services', 3),
('blog', 'blog', 'Latest News & Tips', 'Stay updated with cleaning tips and industry news', 4),
('instagram', 'instagram', 'Follow Us on Instagram', 'See our latest updates and behind-the-scenes content', 5),
('founder_journey', 'founder_video', 'Founder Journey', 'Watch the inspiring story of how SuperSaaf was born', 6);
