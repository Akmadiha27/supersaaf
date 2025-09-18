
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, ExternalLink, Trash2, Image, Video } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface InstagramPost {
  id: string;
  instagram_id: string;
  image_url: string;
  caption?: string;
  post_url: string;
  likes_count: number;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export const InstagramManagement = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<InstagramPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    post_url: '',
    caption: '',
    likes_count: 0,
  });
  const { toast } = useToast();

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('instagram_posts')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setPosts(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch Instagram posts",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const extractInstagramId = (url: string): string => {
    // Extract post ID from Instagram URL patterns
    const patterns = [
      /instagram\.com\/p\/([A-Za-z0-9_-]+)/,
      /instagram\.com\/reel\/([A-Za-z0-9_-]+)/,
      /instagram\.com\/tv\/([A-Za-z0-9_-]+)/,
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    
    // Fallback: generate ID from timestamp
    return `IG_${Date.now()}`;
  };

  const generateMediaUrl = (postUrl: string, instagramId: string): string => {
    // For display purposes, we'll use Instagram's oembed thumbnail
    // In a real implementation, you might use Instagram Basic Display API
    const isReel = postUrl.includes('/reel/');
    
    if (isReel) {
      // For reels, we'll create a placeholder that indicates it's a video
      return `https://www.instagram.com/p/${instagramId}/media/?size=m`;
    } else {
      // For posts, use Instagram's media endpoint
      return `https://www.instagram.com/p/${instagramId}/media/?size=m`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.post_url.trim()) {
        throw new Error("Please provide the Instagram post URL");
      }

      if (!formData.post_url.includes('instagram.com/')) {
        throw new Error("Please provide a valid Instagram URL");
      }

      const instagram_id = extractInstagramId(formData.post_url);
      const image_url = generateMediaUrl(formData.post_url, instagram_id);

      const postData = {
        instagram_id,
        image_url,
        caption: formData.caption,
        post_url: formData.post_url,
        likes_count: formData.likes_count,
        display_order: editingPost ? editingPost.display_order : posts.length + 1,
        is_active: true,
      };

      let result;
      if (editingPost) {
        result = await supabase
          .from('instagram_posts')
          .update(postData)
          .eq('id', editingPost.id);
      } else {
        result = await supabase
          .from('instagram_posts')
          .insert([postData]);
      }
      
      if (result.error) {
        console.error('Supabase error:', result.error);
        throw result.error;
      }

      toast({ 
        title: "Success", 
        description: editingPost ? "Instagram post updated successfully" : "Instagram post added successfully" 
      });

      setDialogOpen(false);
      setEditingPost(null);
      resetForm();
      fetchPosts();
    } catch (error: any) {
      console.error('Instagram post submission error:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to save Instagram post",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      post_url: '',
      caption: '',
      likes_count: 0,
    });
  };

  const handleEdit = (post: InstagramPost) => {
    setEditingPost(post);
    setFormData({
      post_url: post.post_url,
      caption: post.caption || '',
      likes_count: post.likes_count,
    });
    setDialogOpen(true);
  };

  const togglePostStatus = async (postId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('instagram_posts')
        .update({ is_active: !currentStatus })
        .eq('id', postId);

      if (error) throw error;
      toast({ title: "Success", description: "Post status updated" });
      fetchPosts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update post status",
        variant: "destructive",
      });
    }
  };

  const deletePost = async (postId: string) => {
    if (!window.confirm('Are you sure you want to delete this Instagram post?')) return;

    try {
      const { error } = await supabase
        .from('instagram_posts')
        .delete()
        .eq('id', postId);

      if (error) throw error;
      toast({ title: "Success", description: "Instagram post deleted successfully" });
      fetchPosts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete Instagram post",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Help Card */}
      <Card className="border-l-4 border-l-blue-500 bg-blue-50/50">
        <CardContent className="pt-4">
          <h3 className="font-semibold text-blue-900 mb-2">📋 How to Add Instagram Posts</h3>
          <div className="text-sm text-blue-800 space-y-2">
            <div>
              <strong>Simply paste the Instagram URL:</strong>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Copy the Instagram post or reel URL from your browser</li>
                <li>Paste it in the "Instagram Post/Reel Link" field</li>
                <li>The system will automatically detect if it's a post or reel</li>
                <li>Media will auto-loop when displayed on your website</li>
              </ul>
            </div>
            <div className="mt-3 p-2 bg-blue-100 rounded">
              <strong>Supported URLs:</strong>
              <div className="text-xs mt-1">
                <div>• Posts: https://www.instagram.com/p/ABC123/</div>
                <div>• Reels: https://www.instagram.com/reel/ABC123/</div>
                <div>• IGTV: https://www.instagram.com/tv/ABC123/</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Instagram Management</h2>
          <p className="text-muted-foreground">Manage Instagram posts displayed on your website</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingPost(null); resetForm(); }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Instagram Post
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingPost ? 'Edit Instagram Post' : 'Add New Instagram Post'}
              </DialogTitle>
              <DialogDescription>
                Simply paste the Instagram post or reel URL and we'll handle the rest
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="post_url">Instagram Post/Reel Link</Label>
                <Input
                  id="post_url"
                  value={formData.post_url}
                  onChange={(e) => setFormData({ ...formData, post_url: e.target.value })}
                  placeholder="https://www.instagram.com/p/ABC123/ or https://www.instagram.com/reel/ABC123/"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Paste the Instagram post or reel URL from your browser. The system will automatically detect the media type and display it with auto-loop.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="caption">Caption (Optional)</Label>
                <Textarea
                  id="caption"
                  value={formData.caption}
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                  placeholder="Instagram post caption"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="likes_count">Likes Count (Optional)</Label>
                <Input
                  id="likes_count"
                  type="number"
                  value={formData.likes_count}
                  onChange={(e) => setFormData({ ...formData, likes_count: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : editingPost ? 'Update Post' : 'Add Post'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Instagram Posts</CardTitle>
          <CardDescription>Posts displayed on your website's Instagram section</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Preview</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Caption</TableHead>
                <TableHead>Likes</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => {
                const isReel = post.post_url.includes('/reel/');
                return (
                  <TableRow key={post.id}>
                    <TableCell>
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded flex items-center justify-center">
                        {isReel ? (
                          <Video className="w-8 h-8 text-white" />
                        ) : (
                          <Image className="w-8 h-8 text-white" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={isReel ? 'default' : 'secondary'}>
                        {isReel ? 'Reel' : 'Post'}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="truncate">{post.caption || 'No caption'}</div>
                    </TableCell>
                    <TableCell>{post.likes_count}</TableCell>
                    <TableCell>
                      <Badge variant={post.is_active ? 'default' : 'secondary'}>
                        {post.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => window.open(post.post_url, '_blank')}>
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(post)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => togglePostStatus(post.id, post.is_active)}
                        >
                          {post.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => deletePost(post.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
