
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Play, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { FileUpload } from '@/components/ui/file-upload';

interface FounderVideo {
  id: string;
  title: string;
  description?: string;
  video_url: string;
  duration?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export const FounderVideoManagement = () => {
  const [videos, setVideos] = useState<FounderVideo[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<FounderVideo | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    video_url: '',
    duration: '',
  });
  const { toast } = useToast();

  const fetchVideos = async () => {
    try {
      const { data, error } = await supabase
        .from('founder_videos')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setVideos(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch founder videos",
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
        ...formData,
        display_order: editingVideo ? editingVideo.display_order : videos.length + 1,
        is_active: true,
      };

      if (editingVideo) {
        const { error } = await supabase
          .from('founder_videos')
          .update(videoData)
          .eq('id', editingVideo.id);
        
        if (error) throw error;
        toast({ title: "Success", description: "Founder video updated successfully" });
      } else {
        const { error } = await supabase
          .from('founder_videos')
          .insert([videoData]);
        
        if (error) throw error;
        toast({ title: "Success", description: "Founder video added successfully" });
      }

      setDialogOpen(false);
      setEditingVideo(null);
      resetForm();
      fetchVideos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save founder video",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      video_url: '',
      duration: '',
    });
  };

  const handleEdit = (video: FounderVideo) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      description: video.description || '',
      video_url: video.video_url,
      duration: video.duration || '',
    });
    setDialogOpen(true);
  };

  const toggleVideoStatus = async (videoId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('founder_videos')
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
    if (!window.confirm('Are you sure you want to delete this founder video?')) return;

    try {
      const { error } = await supabase
        .from('founder_videos')
        .delete()
        .eq('id', videoId);

      if (error) throw error;
      toast({ title: "Success", description: "Founder video deleted successfully" });
      fetchVideos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete founder video",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Founder Journey Videos</h2>
          <p className="text-muted-foreground">Manage videos showcasing the founder's journey</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingVideo(null); resetForm(); }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Video
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingVideo ? 'Edit Founder Video' : 'Add New Founder Video'}
              </DialogTitle>
              <DialogDescription>
                Add videos showcasing the founder's journey and story
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Video Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., The Beginning of SuperSaaf"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the video content"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <FileUpload
                  bucket="videos"
                  value={formData.video_url}
                  onChange={(url) => setFormData({ ...formData, video_url: url || '' })}
                  label="Video File"
                  accept="video/*"
                  maxSize={10}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g., 5:30 or 5 min 30 sec"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : editingVideo ? 'Update Video' : 'Add Video'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Founder Journey Videos</CardTitle>
          <CardDescription>Videos displayed in the founder journey section with autoplay enabled</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {videos.map((video) => (
                <TableRow key={video.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{video.title}</div>
                      {video.description && (
                        <div className="text-sm text-muted-foreground truncate max-w-xs">
                          {video.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{video.duration || 'N/A'}</TableCell>
                  <TableCell>
                    <Badge variant={video.is_active ? 'default' : 'secondary'}>
                      {video.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => window.open(video.video_url, '_blank')}>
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
                      <Button variant="outline" size="sm" onClick={() => deleteVideo(video.id)}>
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
