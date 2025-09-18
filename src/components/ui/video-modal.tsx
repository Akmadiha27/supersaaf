
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Play, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface VideoModalProps {
  children: React.ReactNode;
  videoUrl?: string;
}

export const VideoModal = ({ children, videoUrl }: VideoModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string>('');
  const [loading, setLoading] = useState(!videoUrl);

  useEffect(() => {
    if (videoUrl) {
      setActiveVideoUrl(videoUrl);
      setLoading(false);
      return;
    }

    const fetchActiveVideo = async () => {
      try {
        // First try to get from demo_video section
        let { data, error } = await supabase
          .from('website_images')
          .select('*')
          .eq('page_section', 'demo_video')
          .eq('is_active', true)
          .order('created_at', { ascending: false })
          .limit(1);

        if (error) throw error;
        
        if (data && data.length > 0) {
          setActiveVideoUrl(data[0].image_url);
        } else {
          // Fallback to founder videos
          const { data: founderData, error: founderError } = await supabase
            .from('founder_videos')
            .select('*')
            .eq('is_active', true)
            .order('display_order', { ascending: true })
            .limit(1);

          if (founderError) throw founderError;
          if (founderData && founderData.length > 0) {
            setActiveVideoUrl(founderData[0].video_url);
          }
        }
      } catch (error) {
        console.error('Error fetching video:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActiveVideo();
  }, [videoUrl]);

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    
    // YouTube URL conversion
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
    }
    
    // YouTube short URL conversion
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
    }
    
    // Vimeo URL conversion
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return `https://player.vimeo.com/video/${videoId}?autoplay=1&muted=1`;
    }
    
    // Direct video URL
    return url;
  };

  if (loading || !activeVideoUrl) {
    return (
      <span className="opacity-50 cursor-not-allowed">
        {children}
      </span>
    );
  }

  const embedUrl = getEmbedUrl(activeVideoUrl);
  const isDirectVideo = !embedUrl.includes('youtube.com') && !embedUrl.includes('vimeo.com');

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-full p-0 border-none bg-transparent">
        <div className="relative bg-black rounded-lg overflow-hidden">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
          
          {isDirectVideo ? (
            <video
              controls
              autoPlay
              muted
              className="w-full aspect-video"
              src={activeVideoUrl}
            />
          ) : (
            <iframe
              src={embedUrl}
              className="w-full aspect-video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
