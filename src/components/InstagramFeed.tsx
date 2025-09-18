
import React from 'react';
import { useInstagramPosts } from '@/hooks/useInstagramPosts';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Heart, Play } from 'lucide-react';

export const InstagramFeed = () => {
  const { posts, loading } = useInstagramPosts();

  if (loading) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Follow Us on Instagram
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[9/16] bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!posts.length) {
    return null;
  }

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Follow Us on Instagram
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 6).map((post) => {
            const isReel = post.post_url.includes('/reel/');
            // Clean URL and create proper embed URL
            const cleanUrl = post.post_url.split('?')[0]; // Remove query parameters
            const embedUrl = `${cleanUrl}embed/`;
            
            return (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-[9/16] overflow-hidden relative cursor-pointer"
                       onClick={() => window.open(post.post_url, '_blank')}>
                    
                    {/* Main Instagram-style display */}
                    <div className="w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex flex-col items-center justify-center relative">
                      
                      {/* Content type indicator */}
                      <div className="text-center text-white mb-4">
                        {isReel ? (
                          <>
                            <div className="w-16 h-16 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center">
                              <Play className="w-8 h-8 text-white fill-white" />
                            </div>
                            <p className="text-lg font-bold mb-1">Instagram Reel</p>
                          </>
                        ) : (
                          <>
                            <div className="w-16 h-16 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center">
                              <span className="text-3xl">📸</span>
                            </div>
                            <p className="text-lg font-bold mb-1">Instagram Post</p>
                          </>
                        )}
                        <p className="text-sm opacity-90">Click to view on Instagram</p>
                      </div>

                      {/* Instagram icon */}
                      <div className="absolute top-4 right-4">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                          <ExternalLink className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      
                      {/* Content type badge */}
                      <div className="absolute top-4 left-4">
                        <div className="bg-black/50 rounded-full px-3 py-1">
                          <span className="text-white text-xs font-medium">
                            {isReel ? '🎬 Reel' : '📷 Post'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Caption overlay */}
                    {post.caption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <p className="text-white text-sm font-medium line-clamp-3">{post.caption}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
