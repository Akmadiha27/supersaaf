import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit, Trash2, Video, Play } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { FileUpload } from '@/components/ui/file-upload';

interface WebsiteVideo {
  id: string;
  page_section: string;
  image_name: string;
  image_url: string;
  alt_text?: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export const VideoManagement = () => {
  const [videos, setVideos] = useState<WebsiteVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<WebsiteVideo | null>(null);
  const [formData, setFormData] = useState({
    image_name: '',
    image_url: '',
    alt_text: ''
  });
  const { toast } = useToast();

  const fetchVideos = async () => {
    try {
      const { data, error } = await supabase
        .from('website_images')
        .select('*')
        .eq('page_section', 'demo_video')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setVideos((data as WebsiteVideo[]) || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch videos",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const videoData = {
        page_section: 'demo_video',
        image_name: formData.image_name,
        image_url: formData.image_url,
        alt_text: formData.alt_text || null,
        display_order: 0,
      };

      if (editingVideo) {
        const { error } = await supabase
          .from('website_images')
          .update(videoData)
          .eq('id', editingVideo.id);
        
        if (error) throw error;
        toast({ title: "Success", description: "Video updated successfully" });
      } else {
        const { error } = await supabase
          .from('website_images')
          .insert([videoData]);
        
        if (error) throw error;
        toast({ title: "Success", description: "Video added successfully" });
      }

      setDialogOpen(false);
      setEditingVideo(null);
      setFormData({
        image_name: '',
        image_url: '',
        alt_text: ''
      });
      fetchVideos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save video",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleVideoStatus = async (videoId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('website_images')
        .update({ is_active: !currentStatus })
        .eq('id', videoId);

      if (error) throw error;
      toast({ title: "Success", description: "Video status updated" });
      fetchVideos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update video status",
        variant: "destructive",
      });
    }
  };

  const deleteVideo = async (videoId: string) => {
    if (!window.confirm('Are you sure you want to delete this video?')) return;

    try {
      const { error } = await supabase
        .from('website_images')
        .delete()
        .eq('id', videoId);

      if (error) throw error;
      toast({ title: "Success", description: "Video deleted successfully" });
      fetchVideos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete video",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (video: WebsiteVideo) => {
    setEditingVideo(video);
    setFormData({
      image_name: video.image_name,
      image_url: video.image_url,
      alt_text: video.alt_text || ''
    });
    setDialogOpen(true);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Video Management</h2>
          <p className="text-muted-foreground">Manage demo videos for the website</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingVideo(null);
              setFormData({
                image_name: '',
                image_url: '',
                alt_text: ''
              });
            }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Video
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingVideo ? 'Edit Video' : 'Add New Video'}</DialogTitle>
              <DialogDescription>
                Manage demo videos for the website
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="image_name">Video Name</Label>
                <Input
                  id="image_name"
                  value={formData.image_name}
                  onChange={(e) => setFormData({...formData, image_name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <FileUpload
                  bucket="videos"
                  value={formData.image_url}
                  onChange={(url) => setFormData({...formData, image_url: url || ''})}
                  label="Video File"
                  accept="video/*"
                  maxSize={50}
                  preview={false}
                />
                <p className="text-sm text-muted-foreground">
                  Upload video files or use YouTube/Vimeo URLs
                </p>
                <div className="mt-2">
                  <Label htmlFor="video_url_manual">Or enter video URL manually</Label>
                  <Input
                    id="video_url_manual"
                    value={formData.image_url}
                    onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                    placeholder="YouTube, Vimeo, or direct video URL"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="alt_text">Description</Label>
                <Input
                  id="alt_text"
                  value={formData.alt_text}
                  onChange={(e) => setFormData({...formData, alt_text: e.target.value})}
                  placeholder="Optional description"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Saving...' : editingVideo ? 'Update Video' : 'Add Video'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Website Videos</CardTitle>
          <CardDescription>All videos available for the website</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Preview</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {videos.map((video) => (
                <TableRow key={video.id}>
                  <TableCell>
                    <div className="w-16 h-16 bg-muted rounded flex items-center justify-center">
                      <Video className="w-6 h-6 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{video.image_name}</TableCell>
                  <TableCell>
                    <Badge variant={video.is_active ? 'default' : 'secondary'}>
                      {video.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    {video.alt_text || 'No description'}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => window.open(video.image_url, '_blank')}>
                        <Play className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(video)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => toggleVideoStatus(video.id, video.is_active)}
                      >
                        {video.is_active ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => deleteVideo(video.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};