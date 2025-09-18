-- Enable RLS on storage.objects table if not already enabled
-- Note: This may already be enabled by default in Supabase
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;