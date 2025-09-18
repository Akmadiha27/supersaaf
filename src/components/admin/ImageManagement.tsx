import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { FileUpload } from '@/components/ui/file-upload';

interface WebsiteImage {
  id: string;
  page_section: string;
  image_name: string;
  image_url: string;
  alt_text?: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export const ImageManagement = () => {
  const [images, setImages] = useState<WebsiteImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<WebsiteImage | null>(null);
  const [formData, setFormData] = useState({
    page_section: '',
    image_name: '',
    image_url: '',
    alt_text: '',
    display_order: '0'
  });
  const { toast } = useToast();

  const pageSections = [
    'hero',
    'about',
    'lakhpati_didi',
    'product_showcase',
    'how_it_works',
    'contact',
    'footer'
  ];

  const fetchImages = async () => {
    try {
      const { data, error } = await supabase
        .from('website_images')
        .select('*')
        .order('page_section', { ascending: true })
        .order('display_order', { ascending: true });

      if (error) throw error;
      setImages((data as WebsiteImage[]) || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch images",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const imageData = {
        page_section: formData.page_section,
        image_name: formData.image_name,
        image_url: formData.image_url,
        alt_text: formData.alt_text || null,
        display_order: parseInt(formData.display_order) || 0,
      };

      if (editingImage) {
        const { error } = await supabase
          .from('website_images')
          .update(imageData)
          .eq('id', editingImage.id);
        
        if (error) throw error;
        toast({ title: "Success", description: "Image updated successfully" });
      } else {
        const { error } = await supabase
          .from('website_images')
          .insert([imageData]);
        
        if (error) throw error;
        toast({ title: "Success", description: "Image added successfully" });
      }

      setDialogOpen(false);
      setEditingImage(null);
      setFormData({
        page_section: '',
        image_name: '',
        image_url: '',
        alt_text: '',
        display_order: '0'
      });
      fetchImages();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save image",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleImageStatus = async (imageId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('website_images')
        .update({ is_active: !currentStatus })
        .eq('id', imageId);

      if (error) throw error;
      toast({ title: "Success", description: "Image status updated" });
      fetchImages();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update image status",
        variant: "destructive",
      });
    }
  };

  const deleteImage = async (imageId: string) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      const { error } = await supabase
        .from('website_images')
        .delete()
        .eq('id', imageId);

      if (error) throw error;
      toast({ title: "Success", description: "Image deleted successfully" });
      fetchImages();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete image",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (image: WebsiteImage) => {
    setEditingImage(image);
    setFormData({
      page_section: image.page_section,
      image_name: image.image_name,
      image_url: image.image_url,
      alt_text: image.alt_text || '',
      display_order: image.display_order.toString()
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
          <h2 className="text-2xl font-bold">Website Image Management</h2>
          <p className="text-muted-foreground">Manage images across all pages of the website</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingImage(null);
              setFormData({
                page_section: '',
                image_name: '',
                image_url: '',
                alt_text: '',
                display_order: '0'
              });
            }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Image
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingImage ? 'Edit Image' : 'Add New Image'}</DialogTitle>
              <DialogDescription>
                Manage website images for different page sections
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="page_section">Page Section</Label>
                <Select value={formData.page_section} onValueChange={(value) => setFormData({...formData, page_section: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select page section" />
                  </SelectTrigger>
                  <SelectContent>
                    {pageSections.map((section) => (
                      <SelectItem key={section} value={section}>
                        {section.replace('_', ' ').toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_name">Image Name</Label>
                <Input
                  id="image_name"
                  value={formData.image_name}
                  onChange={(e) => setFormData({...formData, image_name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <FileUpload
                  bucket="website-images"
                  value={formData.image_url}
                  onChange={(url) => setFormData({...formData, image_url: url || ''})}
                  label="Website Image"
                  accept="image/*"
                  maxSize={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="alt_text">Alt Text</Label>
                <Input
                  id="alt_text"
                  value={formData.alt_text}
                  onChange={(e) => setFormData({...formData, alt_text: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="display_order">Display Order</Label>
                <Input
                  id="display_order"
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({...formData, display_order: e.target.value})}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Saving...' : editingImage ? 'Update Image' : 'Add Image'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Website Images</CardTitle>
          <CardDescription>All images used across the website</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Preview</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Page Section</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {images.map((image) => (
                <TableRow key={image.id}>
                  <TableCell>
                    <img
                      src={image.image_url}
                      alt={image.alt_text || image.image_name}
                      className="w-16 h-16 object-cover rounded"
                      onError={(e) => {
                        e.currentTarget.src = '/placeholder.svg';
                      }}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{image.image_name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {image.page_section.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={image.is_active ? 'default' : 'secondary'}>
                      {image.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>{image.display_order}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(image)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => toggleImageStatus(image.id, image.is_active)}
                      >
                        {image.is_active ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => deleteImage(image.id)}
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