'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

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

export default function ExplorePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const searchParams = useSearchParams();
  const supabase = createClient();

  useEffect(() => {
    const query = searchParams.get('q') || '';
    setSearchQuery(query);
    fetchPosts(query);
  }, [searchParams]);

  const fetchPosts = async (query: string) => {
    setLoading(true);

    let request = supabase
      .from('posts')
      .select('*, profiles(username, avatar_url)')
      .order('created_at', { ascending: false });

    if (query) {
      request = request.ilike('content', `%${query}%`);
    }

    const { data, error } = await request.limit(20);

    if (!error && data) {
      setPosts(data as Post[]);
    }

    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPosts(searchQuery);
  };

  return (
    <div className="py-8">
      {/* Search Bar */}
      <div className="mb-8">
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts and hashtags..."
              className="w-full bg-card text-foreground rounded-full px-6 py-3 pl-12 border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              🔍
            </span>
          </div>
        </form>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="col-span-full bg-card rounded-2xl p-12 border border-border text-center">
            <p className="text-muted-foreground mb-2">No posts found</p>
            <p className="text-sm text-muted-foreground">
              Try searching for different keywords
            </p>
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition cursor-pointer"
            >
              {/* Post Image */}
              {post.image_url ? (
                <img
                  src={post.image_url}
                  alt="Post"
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-pink-500/20 via-cyan-500/20 to-yellow-500/20"></div>
              )}

              {/* Post Info */}
              <div className="p-4">
                {/* Author */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500"></div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {post.profiles?.username || 'Unknown'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <p className="text-foreground text-sm line-clamp-3 mb-3">
                  {post.content}
                </p>

                {/* Stats */}
                <div className="flex gap-4 pt-3 border-t border-border text-xs text-muted-foreground">
                  <span>❤️ {post.likes_count}</span>
                  <span>💬 {post.comments_count}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
