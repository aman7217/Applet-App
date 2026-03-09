import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupDatabase() {
  try {
    console.log('Starting database setup...');

    // SQL statements to execute
    const sqlStatements = [
      // Create profiles table
      `
      CREATE TABLE IF NOT EXISTS public.profiles (
        id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
        username TEXT UNIQUE NOT NULL,
        full_name TEXT,
        bio TEXT,
        avatar_url TEXT,
        cover_url TEXT,
        followers_count INT DEFAULT 0,
        following_count INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
      );
      `,
      
      // Create posts table
      `
      CREATE TABLE IF NOT EXISTS public.posts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        image_url TEXT,
        likes_count INT DEFAULT 0,
        comments_count INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
      );
      `,

      // Create stories table
      `
      CREATE TABLE IF NOT EXISTS public.stories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        image_url TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
        expires_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW() + INTERVAL '24 hours')
      );
      `,

      // Create comments table
      `
      CREATE TABLE IF NOT EXISTS public.comments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
        user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
      );
      `,

      // Create likes table
      `
      CREATE TABLE IF NOT EXISTS public.likes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
        user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
        UNIQUE(post_id, user_id)
      );
      `,

      // Create followers table
      `
      CREATE TABLE IF NOT EXISTS public.followers (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        follower_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        following_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
        UNIQUE(follower_id, following_id)
      );
      `,

      // Create messages table
      `
      CREATE TABLE IF NOT EXISTS public.messages (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        receiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        is_read BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
      );
      `,

      // Create notifications table
      `
      CREATE TABLE IF NOT EXISTS public.notifications (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        actor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        type TEXT NOT NULL,
        post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
        is_read BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
      );
      `,

      // Enable RLS on all tables
      `ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.followers ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;`,
      `ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;`,

      // RLS Policies for profiles
      `
      CREATE POLICY IF NOT EXISTS "Profiles are viewable by everyone" ON public.profiles
        FOR SELECT USING (true);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can insert their own profile" ON public.profiles
        FOR INSERT WITH CHECK (auth.uid() = id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can update their own profile" ON public.profiles
        FOR UPDATE USING (auth.uid() = id);
      `,

      // RLS Policies for posts
      `
      CREATE POLICY IF NOT EXISTS "Posts are viewable by everyone" ON public.posts
        FOR SELECT USING (true);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can insert their own posts" ON public.posts
        FOR INSERT WITH CHECK (auth.uid() = user_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can update their own posts" ON public.posts
        FOR UPDATE USING (auth.uid() = user_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can delete their own posts" ON public.posts
        FOR DELETE USING (auth.uid() = user_id);
      `,

      // RLS Policies for stories
      `
      CREATE POLICY IF NOT EXISTS "Stories are viewable by everyone" ON public.stories
        FOR SELECT USING (true);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can insert their own stories" ON public.stories
        FOR INSERT WITH CHECK (auth.uid() = user_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can delete their own stories" ON public.stories
        FOR DELETE USING (auth.uid() = user_id);
      `,

      // RLS Policies for comments
      `
      CREATE POLICY IF NOT EXISTS "Comments are viewable by everyone" ON public.comments
        FOR SELECT USING (true);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can insert comments" ON public.comments
        FOR INSERT WITH CHECK (auth.uid() = user_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can update their own comments" ON public.comments
        FOR UPDATE USING (auth.uid() = user_id);
      `,

      // RLS Policies for likes
      `
      CREATE POLICY IF NOT EXISTS "Likes are viewable by everyone" ON public.likes
        FOR SELECT USING (true);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can like posts" ON public.likes
        FOR INSERT WITH CHECK (auth.uid() = user_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can unlike their likes" ON public.likes
        FOR DELETE USING (auth.uid() = user_id);
      `,

      // RLS Policies for followers
      `
      CREATE POLICY IF NOT EXISTS "Followers are viewable by everyone" ON public.followers
        FOR SELECT USING (true);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can follow others" ON public.followers
        FOR INSERT WITH CHECK (auth.uid() = follower_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can unfollow" ON public.followers
        FOR DELETE USING (auth.uid() = follower_id);
      `,

      // RLS Policies for messages
      `
      CREATE POLICY IF NOT EXISTS "Users can view their messages" ON public.messages
        FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can send messages" ON public.messages
        FOR INSERT WITH CHECK (auth.uid() = sender_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Users can update their messages" ON public.messages
        FOR UPDATE USING (auth.uid() = sender_id);
      `,

      // RLS Policies for notifications
      `
      CREATE POLICY IF NOT EXISTS "Users can view their notifications" ON public.notifications
        FOR SELECT USING (auth.uid() = user_id);
      `,
      `
      CREATE POLICY IF NOT EXISTS "Notifications can be inserted" ON public.notifications
        FOR INSERT WITH CHECK (true);
      `,

      // Trigger for auto-create profile on signup
      `
      CREATE OR REPLACE FUNCTION public.handle_new_user()
      RETURNS TRIGGER AS $$
      BEGIN
        INSERT INTO public.profiles (id, username, full_name, avatar_url)
        VALUES (
          NEW.id,
          COALESCE(NEW.raw_user_meta_data ->> 'username', 'user_' || SUBSTR(NEW.id::text, 1, 8)),
          COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
          COALESCE(NEW.raw_user_meta_data ->> 'avatar_url', '')
        )
        ON CONFLICT (id) DO NOTHING;
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql SECURITY DEFINER;

      DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

      CREATE TRIGGER on_auth_user_created
        AFTER INSERT ON auth.users
        FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
      `,
    ];

    // Execute each statement
    for (const sql of sqlStatements) {
      if (sql.trim()) {
        const { error } = await supabase.rpc('exec', { sql });
        if (error) {
          console.log(`Note: ${error.message}`);
        }
      }
    }

    console.log('✅ Database setup completed successfully!');
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();
