
import React, { useRef, useEffect } from 'react';
import { useFounderVideos } from '@/hooks/useFounderVideos';
import { Card, CardContent } from '@/components/ui/card';
import { VideoModal } from '@/components/ui/video-modal';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

export const FounderJourney = () => {
  const { videos, loading } = useFounderVideos();
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    videoRefs.current.forEach((video, index) => {
      if (video) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                video.play().catch(console.error);
              } else {
                video.pause();
              }
            });
          },
          { threshold: 0.5 }
        );
        
        observer.observe(video);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, [videos]);

  const getVideoElement = (url: string) => {
    // Check if it's a direct video URL
    if (url.includes('.mp4') || url.includes('.webm') || url.includes('.mov') || url.includes('.avi')) {
      return url;
    }
    return null;
  };

  if (loading) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Founder's Journey
          </h2>
          <div className="flex justify-center">
            <div className="aspect-video bg-muted animate-pulse rounded-lg w-full max-w-2xl" />
          </div>
        </div>
      </section>
    );
  }

  if (!videos.length) {
    return null;
  }

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Founder's Journey
        </h2>
        <div className="space-y-8">
          {videos.map((video, index) => {
            const directVideoUrl = getVideoElement(video.video_url);
            
            return (
              <Card key={video.id} className="group overflow-hidden max-w-2xl mx-auto">
                <CardContent className="p-0 relative">
                  <div className="aspect-video overflow-hidden relative">
                    {directVideoUrl ? (
                      <video
                        ref={(el) => videoRefs.current[index] = el}
                        className="w-full h-full object-cover"
                        src={directVideoUrl}
                        loop
                        muted
                        playsInline
                        controls
                        onError={(e) => console.error('Video error:', e)}
                      />
                    ) : (
                      <>
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                          <Play className="w-12 h-12 text-primary" />
                        </div>
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <VideoModal videoUrl={video.video_url}>
                            <Button size="lg" className="bg-primary/90 hover:bg-primary">
                              <Play className="w-5 h-5 mr-2" />
                              Watch Video
                            </Button>
                          </VideoModal>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-semibold text-xl mb-3">{video.title}</h3>
                    {video.description && (
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {video.description}
                      </p>
                    )}
                    {video.duration && (
                      <span className="text-sm bg-muted px-3 py-1 rounded-full">
                        {video.duration}
                      </span>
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

export default FounderJourney;
