import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { FileUpload } from '@/components/ui/file-upload';

interface Logo {
  id: string;
  image_name: string;
  image_url: string;
  alt_text?: string;
  is_active: boolean;
  created_at: string;
}

export const LogoManagement = () => {
  const [logos, setLogos] = useState<Logo[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLogo, setEditingLogo] = useState<Logo | null>(null);
  const [formData, setFormData] = useState({
    image_name: '',
    image_url: '',
    alt_text: ''
  });
  const { toast } = useToast();

  const fetchLogos = async () => {
    try {
      const { data, error } = await supabase
        .from('website_images')
        .select('*')
        .eq('page_section', 'logo')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLogos((data as Logo[]) || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch logos",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const logoData = {
        page_section: 'logo',
        image_name: formData.image_name,
        image_url: formData.image_url,
        alt_text: formData.alt_text || null,
        display_order: 0,
      };

      if (editingLogo) {
        const { error } = await supabase
          .from('website_images')
          .update(logoData)
          .eq('id', editingLogo.id);
        
        if (error) throw error;
        toast({ title: "Success", description: "Logo updated successfully" });
      } else {
        // Deactivate all existing logos first (only one logo should be active)
        await supabase
          .from('website_images')
          .update({ is_active: false })
          .eq('page_section', 'logo');

        const { error } = await supabase
          .from('website_images')
          .insert([{ ...logoData, is_active: true }]);
        
        if (error) throw error;
        toast({ title: "Success", description: "Logo added successfully" });
      }

      setDialogOpen(false);
      setEditingLogo(null);
      setFormData({
        image_name: '',
        image_url: '',
        alt_text: ''
      });
      fetchLogos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save logo",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const setActiveLogo = async (logoId: string) => {
    try {
      // Deactivate all logos first
      await supabase
        .from('website_images')
        .update({ is_active: false })
        .eq('page_section', 'logo');

      // Activate the selected logo
      const { error } = await supabase
        .from('website_images')
        .update({ is_active: true })
        .eq('id', logoId);

      if (error) throw error;
      toast({ title: "Success", description: "Logo set as active" });
      fetchLogos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to set active logo",
        variant: "destructive",
      });
    }
  };

  const deleteLogo = async (logoId: string) => {
    if (!window.confirm('Are you sure you want to delete this logo?')) return;

    try {
      const { error } = await supabase
        .from('website_images')
        .delete()
        .eq('id', logoId);

      if (error) throw error;
      toast({ title: "Success", description: "Logo deleted successfully" });
      fetchLogos();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete logo",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (logo: Logo) => {
    setEditingLogo(logo);
    setFormData({
      image_name: logo.image_name,
      image_url: logo.image_url,
      alt_text: logo.alt_text || ''
    });
    setDialogOpen(true);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  const activeLogo = logos.find(logo => logo.is_active);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Logo Management</h2>
          <p className="text-muted-foreground">Manage your website logo</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingLogo(null);
              setFormData({
                image_name: '',
                image_url: '',
                alt_text: ''
              });
            }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Logo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingLogo ? 'Edit Logo' : 'Add New Logo'}</DialogTitle>
              <DialogDescription>
                Upload a new logo for your website
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="image_name">Logo Name</Label>
                <Input
                  id="image_name"
                  value={formData.image_name}
                  onChange={(e) => setFormData({...formData, image_name: e.target.value})}
                  placeholder="e.g., Main Logo, Dark Logo"
                  required
                />
              </div>
              <div className="space-y-2">
                <FileUpload
                  bucket="website-images"
                  value={formData.image_url}
                  onChange={(url) => setFormData({...formData, image_url: url || ''})}
                  label="Logo Image"
                  accept="image/*"
                  maxSize={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="alt_text">Alt Text</Label>
                <Input
                  id="alt_text"
                  value={formData.alt_text}
                  onChange={(e) => setFormData({...formData, alt_text: e.target.value})}
                  placeholder="Logo description for accessibility"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Saving...' : editingLogo ? 'Update Logo' : 'Add Logo'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Current Active Logo */}
      {activeLogo && (
        <Card>
          <CardHeader>
            <CardTitle>Current Active Logo</CardTitle>
            <CardDescription>This logo is currently displayed on your website</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <img
                src={activeLogo.image_url}
                alt={activeLogo.alt_text || activeLogo.image_name}
                className="w-20 h-20 object-contain bg-muted rounded border p-2"
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.svg';
                }}
              />
              <div>
                <h3 className="font-medium">{activeLogo.image_name}</h3>
                <p className="text-sm text-muted-foreground">
                  {activeLogo.alt_text || 'No description'}
                </p>
                <Badge variant="default" className="mt-1">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* All Logos */}
      <Card>
        <CardHeader>
          <CardTitle>All Logos</CardTitle>
          <CardDescription>Manage all uploaded logos</CardDescription>
        </CardHeader>
        <CardContent>
          {logos.length === 0 ? (
            <div className="text-center py-8">
              <ImageIcon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No logos uploaded yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {logos.map((logo) => (
                <div key={logo.id} className="border rounded-lg p-4 space-y-3">
                  <img
                    src={logo.image_url}
                    alt={logo.alt_text || logo.image_name}
                    className="w-full h-24 object-contain bg-muted rounded"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                  <div>
                    <h3 className="font-medium truncate">{logo.image_name}</h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {logo.alt_text || 'No description'}
                    </p>
                    <Badge variant={logo.is_active ? 'default' : 'secondary'} className="mt-1">
                      {logo.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(logo)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    {!logo.is_active && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setActiveLogo(logo.id)}
                      >
                        Set Active
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => deleteLogo(logo.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};