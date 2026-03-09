'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Post {
  id: string;
  content: string;
  image_url?: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  user_id: string;
  profiles?: {
    username: string;
    avatar_url?: string;
  };
}

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [postContent, setPostContent] = useState('');
  const [posting, setPosting] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('posts')
      .select('*, profiles(username, avatar_url)')
      .order('created_at', { ascending: false })
      .limit(10);

    if (!error && data) {
      setPosts(data as Post[]);
    }
    setLoading(false);
  };

  const handlePostCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    setPosting(true);
    const { data: user } = await supabase.auth.getUser();

    if (!user.user) {
      setPosting(false);
      return;
    }

    const { error } = await supabase.from('posts').insert({
      user_id: user.user.id,
      content: postContent,
    });

    if (!error) {
      setPostContent('');
      await fetchPosts();
    }
    setPosting(false);
  };

  const handleLike = async (postId: string) => {
    const { data: user } = await supabase.auth.getUser();
    if (!user.user) return;

    // Check if already liked
    const { data: existing } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', postId)
      .eq('user_id', user.user.id)
      .single();

    if (existing) {
      // Unlike
      await supabase
        .from('likes')
        .delete()
        .eq('id', existing.id);
    } else {
      // Like
      await supabase.from('likes').insert({
        post_id: postId,
        user_id: user.user.id,
      });
    }

    await fetchPosts();
  };

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Create Post Card */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <form onSubmit={handlePostCreate} className="space-y-4">
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full bg-muted text-foreground rounded-xl p-4 border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={4}
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  className="px-6 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition"
                >
                  Add Photo
                </button>
                <button
                  type="submit"
                  disabled={posting || !postContent.trim()}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition disabled:opacity-50"
                >
                  {posting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </form>
          </div>

          {/* Posts Feed */}
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-card rounded-2xl p-12 border border-border text-center">
              <p className="text-muted-foreground mb-4">No posts yet</p>
              <p className="text-sm text-muted-foreground">Be the first to share something!</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-card rounded-2xl p-6 border border-border">
                {/* Post Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {post.profiles?.username || 'Unknown'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Post Content */}
                <p className="text-foreground mb-4 leading-relaxed">{post.content}</p>

                {/* Post Image */}
                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt="Post"
                    className="w-full rounded-xl mb-4 object-cover"
                  />
                )}

                {/* Post Actions */}
                <div className="flex gap-6 pt-4 border-t border-border">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition"
                  >
                    <span>❤️</span>
                    <span>{post.likes_count}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition">
                    <span>💬</span>
                    <span>{post.comments_count}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition">
                    <span>↗️</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block space-y-6">
          {/* Trending */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-xl font-bold text-foreground mb-4">Trending</h3>
            <div className="space-y-4">
              {['#applet', '#socialmedia', '#connect'].map((trend) => (
                <Link
                  key={trend}
                  href={`/dashboard/explore?q=${trend}`}
                  className="block p-3 hover:bg-muted rounded-lg transition"
                >
                  <p className="font-semibold text-foreground">{trend}</p>
                  <p className="text-xs text-muted-foreground">1.2K posts</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-xl font-bold text-foreground mb-4">Who to follow</h3>
            <div className="space-y-4">
              {['john_doe', 'jane_smith', 'alex_cool'].map((user) => (
                <div key={user} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full"></div>
                    <p className="font-semibold text-foreground">{user}</p>
                  </div>
                  <button className="px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm hover:opacity-90 transition">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
