'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface Profile {
  id: string;
  username: string;
  full_name: string;
  bio?: string;
  avatar_url?: string;
  cover_url?: string;
  followers_count: number;
  following_count: number;
  created_at: string;
}

interface Post {
  id: string;
  content: string;
  image_url?: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [bio, setBio] = useState('');
  const [fullName, setFullName] = useState('');
  const searchParams = useSearchParams();
  const userId = searchParams.get('id');
  const supabase = createClient();

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    setLoading(true);
    const { data: user } = await supabase.auth.getUser();

    const profileId = userId || user.user?.id;
    if (!profileId) return;

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', profileId)
      .single();

    if (profileData) {
      setProfile(profileData as Profile);
      setBio(profileData.bio || '');
      setFullName(profileData.full_name || '');
    }

    // Fetch posts
    const { data: postsData } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', profileId)
      .order('created_at', { ascending: false });

    if (postsData) {
      setPosts(postsData as Post[]);
    }

    setLoading(false);
  };

  const handleUpdateProfile = async () => {
    if (!profile) return;

    const { error } = await supabase
      .from('profiles')
      .update({ bio, full_name: fullName })
      .eq('id', profile.id);

    if (!error) {
      setProfile({ ...profile, bio, full_name: fullName });
      setEditMode(false);
    }
  };

  const handleFollowToggle = async () => {
    if (!profile) return;

    const { data: user } = await supabase.auth.getUser();
    if (!user.user) return;

    if (isFollowing) {
      await supabase
        .from('followers')
        .delete()
        .eq('follower_id', user.user.id)
        .eq('following_id', profile.id);
    } else {
      await supabase.from('followers').insert({
        follower_id: user.user.id,
        following_id: profile.id,
      });
    }

    setIsFollowing(!isFollowing);
  };

  if (loading) {
    return (
      <div className="py-8 text-center">
        <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!profile) {
    return <div className="py-8 text-center text-foreground">Profile not found</div>;
  }

  return (
    <div className="py-8">
      {/* Profile Header */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden mb-8">
        {/* Cover */}
        <div className="h-48 bg-gradient-to-r from-pink-500/20 via-cyan-500/20 to-yellow-500/20"></div>

        {/* Profile Info */}
        <div className="px-8 pb-8 -mt-16 relative z-10">
          <div className="flex items-end gap-6 mb-6">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full border-4 border-card bg-gradient-to-r from-pink-500 via-cyan-500 to-yellow-500"></div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground">{profile.full_name}</h1>
              <p className="text-muted-foreground">@{profile.username}</p>
            </div>

            <button
              onClick={handleFollowToggle}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                isFollowing
                  ? 'bg-muted text-foreground hover:bg-muted-foreground'
                  : 'bg-primary text-primary-foreground hover:opacity-90'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>

          {/* Bio */}
          {editMode ? (
            <div className="space-y-4 mb-6">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name"
                className="w-full bg-muted text-foreground rounded-lg p-3 border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Bio"
                className="w-full bg-muted text-foreground rounded-lg p-3 border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={3}
              />
              <div className="flex gap-3">
                <button
                  onClick={handleUpdateProfile}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-6 py-2 bg-muted text-foreground rounded-lg hover:bg-muted-foreground transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              {profile.bio && <p className="text-foreground mb-4">{profile.bio}</p>}
              <button
                onClick={() => setEditMode(true)}
                className="text-primary hover:underline"
              >
                Edit profile
              </button>
            </>
          )}

          {/* Stats */}
          <div className="flex gap-8 mt-6 pt-6 border-t border-border">
            <div>
              <p className="text-2xl font-bold text-foreground">{posts.length}</p>
              <p className="text-muted-foreground">Posts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.followers_count}</p>
              <p className="text-muted-foreground">Followers</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.following_count}</p>
              <p className="text-muted-foreground">Following</p>
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Posts</h2>
        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="bg-card rounded-2xl p-12 border border-border text-center">
              <p className="text-muted-foreground">No posts yet</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-card rounded-2xl p-6 border border-border">
                <p className="text-foreground mb-4">{post.content}</p>
                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt="Post"
                    className="w-full rounded-xl mb-4 object-cover"
                  />
                )}
                <div className="flex gap-6 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span>❤️</span>
                    <span>{post.likes_count}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span>💬</span>
                    <span>{post.comments_count}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
