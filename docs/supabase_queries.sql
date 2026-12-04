-- ==========================================
-- INVISION PORTAL: DATABASE UTILITIES
-- ==========================================

-- ------------------------------------------
-- 1. SETUP: Create Client-Developer Links Table
-- Run this once during setup.
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.client_developers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  developer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Prevent duplicate developer-client mappings
  CONSTRAINT unique_developer_client UNIQUE (developer_id, client_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.client_developers ENABLE ROW LEVEL SECURITY;

-- Add read access policy
CREATE POLICY "Users can view their own client-developer links"
  ON public.client_developers
  FOR SELECT
  TO authenticated
  USING (auth.uid() = developer_id OR auth.uid() = client_id);


-- ------------------------------------------
-- 2. LINKING: Link a Developer to a Client
-- Run this whenever a developer needs access to all of a client's albums.
-- ------------------------------------------
INSERT INTO public.client_developers (developer_id, client_id)
VALUES (
  'DEVELOPER_UUID_HERE', -- Replace with developer's auth/profile UUID
  'CLIENT_UUID_HERE'     -- Replace with client's auth/profile UUID
);


-- ------------------------------------------
-- 3. UPDATING: Change a Client's Email Address
-- Run this to change a client's email without breaking their profile or links.
-- ------------------------------------------
UPDATE auth.users
SET email = 'new_email@example.com' -- Replace with their real email address
WHERE id = 'CLIENT_UUID_HERE';       -- Replace with the client's auth UUID


-- ------------------------------------------
-- 4. DELIVERABLES: Link a SmugMug Gallery to a Client
-- Run this to assign a new SmugMug gallery to a client.
-- ------------------------------------------
INSERT INTO public.client_albums (profile_id, album_key, album_name)
VALUES (
  'CLIENT_UUID_HERE',  -- Replace with client's auth UUID
  'SMUGMUG_KEY_HERE',  -- Replace with SmugMug album key (e.g. ZC5R5b)
  'Album Display Name' -- Replace with the album title (e.g. Patriot Concrete Showcase)
);
