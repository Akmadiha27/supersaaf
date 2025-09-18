
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw, CheckCircle, ArrowRight, Upload } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { FileUpload } from '@/components/ui/file-upload';
import { useWebsiteImages } from '@/hooks/useWebsiteImages';

interface WebsiteImage {
  id: string;
  page_section: string;
  image_name: string;
  image_url: string;
  alt_text: string | null;
  is_active: boolean;
  display_order: number | null;
}

export const ImageReplacement = () => {
  const [images, setImages] = useState<WebsiteImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<WebsiteImage | null>(null);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const { toast } = useToast();
  const { refetch } = useWebsiteImages();

  const pageSections = [
    { value: 'hero', label: 'Hero Section', description: 'Main banner image on homepage' },
    { value: 'about', label: 'About Section', description: 'About us images and team photos' },
    { value: 'lakhpati_didi', label: 'Lakhpati Didi Section', description: 'Women empowerment program images' },
    { value: 'product_showcase', label: 'Product Showcase', description: 'Main product images and demonstrations' },
    { value: 'how_it_works', label: 'How It Works', description: 'Step-by-step process images' },
    { value: 'testimonials', label: 'Testimonials', description: 'Customer review and success story images' },
    { value: 'gallery', label: 'Product Gallery', description: 'Product gallery and lifestyle images' },
    { value: 'before_after', label: 'Before & After', description: 'Cleaning demonstration images' },
    { value: 'ingredients', label: 'Ingredients', description: 'Natural ingredient showcase images' },
    { value: 'contact', label: 'Contact Section', description: 'Contact page and location images' },
    { value: 'footer', label: 'Footer Section', description: 'Footer background and brand images' },
    { value: 'banners', label: 'Promotional Banners', description: 'Special offers and announcement banners' },
    { value: 'social_proof', label: 'Social Proof', description: 'Certifications, awards, and media coverage' },
    { value: 'sustainability', label: 'Sustainability', description: 'Eco-friendly and sustainability images' }
  ];

  const fetchImages = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('website_images')
        .select('*')
        .eq('is_active', true)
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

  const handleImageSelect = (imageId: string) => {
    const image = images.find(img => img.id === imageId);
    setSelectedImage(image || null);
    setNewImageUrl('');
    setSuccessMessage('');
  };

  const handleReplaceImage = async () => {
    if (!selectedImage || !newImageUrl) {
      toast({
        title: "Error",
        description: "Please select an image and upload a new one",
        variant: "destructive",
      });
      return;
    }

    try {
      setUpdating(true);
      
      // Add cache busting parameter to force refresh
      const timestampedUrl = `${newImageUrl}?t=${Date.now()}`;
      
      const { error } = await supabase
        .from('website_images')
        .update({ 
          image_url: timestampedUrl,
          updated_at: new Date().toISOString()
        })
        .eq('id', selectedImage.id);

      if (error) throw error;

      // Update local state
      setImages(prev => prev.map(img => 
        img.id === selectedImage.id 
          ? { ...img, image_url: timestampedUrl }
          : img
      ));

      // Update selected image
      setSelectedImage(prev => prev ? { ...prev, image_url: timestampedUrl } : null);

      // Trigger refetch in the hook to update other components
      await refetch();

      setSuccessMessage('✅ Image updated successfully and will reflect on the live site.');
      setNewImageUrl('');

      toast({
        title: "Success",
        description: "Image replaced successfully!",
      });

    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to replace image",
        variant: "destructive",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleRefreshLiveView = () => {
    // Force refresh the page to clear any cached images
    window.location.reload();
  };

  const getSectionLabel = (section: string) => {
    const found = pageSections.find(s => s.value === section);
    return found ? found.label : section.replace('_', ' ').toUpperCase();
  };

  const getSectionDescription = (section: string) => {
    const found = pageSections.find(s => s.value === section);
    return found ? found.description : '';
  };

  const groupImagesBySection = () => {
    const grouped = images.reduce((acc, image) => {
      if (!acc[image.page_section]) {
        acc[image.page_section] = [];
      }
      acc[image.page_section].push(image);
      return acc;
    }, {} as Record<string, WebsiteImage[]>);
    
    return grouped;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="w-6 h-6 animate-spin mr-2" />
        Loading images...
      </div>
    );
  }

  const groupedImages = groupImagesBySection();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Image Replacement</h2>
        <p className="text-muted-foreground">Replace images on the live website with before/after preview</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Image to Replace</CardTitle>
          <CardDescription>Choose an image from your website to update</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Choose Image by Section</label>
            <Select onValueChange={handleImageSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Select an image to replace" />
              </SelectTrigger>
              <SelectContent className="max-h-96 overflow-y-auto">
                {Object.entries(groupedImages).map(([section, sectionImages]) => (
                  <div key={section}>
                    <div className="px-2 py-1 text-xs font-semibold text-muted-foreground bg-muted/50 sticky top-0">
                      {getSectionLabel(section)} ({sectionImages.length} images)
                    </div>
                    {sectionImages.map((image) => (
                      <SelectItem key={image.id} value={image.id} className="py-3">
                        <div className="flex items-center space-x-3 w-full">
                          <img 
                            src={image.image_url} 
                            alt={image.image_name}
                            className="w-12 h-12 object-cover rounded border"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{image.image_name}</div>
                            <div className="text-xs text-muted-foreground truncate">
                              {getSectionDescription(section)}
                            </div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </div>
                ))}
                {Object.keys(groupedImages).length === 0 && (
                  <div className="px-2 py-4 text-center text-muted-foreground">
                    No images found. Please add some images first.
                  </div>
                )}
              </SelectContent>
            </Select>
          </div>

          {selectedImage && (
            <div className="space-y-4 border-t pt-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Current Image</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{getSectionLabel(selectedImage.page_section)}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {getSectionDescription(selectedImage.page_section)}
                    </span>
                  </div>
                  <div className="border rounded-lg p-4 bg-muted/20">
                    <img
                      src={selectedImage.image_url}
                      alt={selectedImage.image_name}
                      className="w-full max-w-md mx-auto rounded-lg shadow-sm"
                    />
                    <p className="text-center text-sm text-muted-foreground mt-2">
                      {selectedImage.image_name}
                    </p>
                    {selectedImage.alt_text && (
                      <p className="text-center text-xs text-muted-foreground mt-1">
                        Alt text: {selectedImage.alt_text}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Upload New Image</h3>
                <FileUpload
                  bucket="website-images"
                  value={newImageUrl}
                  onChange={(url) => setNewImageUrl(url || '')}
                  label="Replacement Image"
                  accept="image/*"
                  maxSize={10}
                />
              </div>

              {newImageUrl && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Before & After Comparison</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-center">Current (Before)</p>
                      <div className="border rounded-lg p-2 bg-muted/10">
                        <img
                          src={selectedImage.image_url}
                          alt="Current"
                          className="w-full h-40 object-cover rounded"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-center">
                      <ArrowRight className="w-8 h-8 text-primary" />
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-center">New (After)</p>
                      <div className="border rounded-lg p-2 bg-primary/5">
                        <img
                          src={newImageUrl}
                          alt="New"
                          className="w-full h-40 object-cover rounded"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      onClick={handleReplaceImage} 
                      disabled={updating}
                      className="flex-1"
                    >
                      {updating ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Updating...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Replace Image
                        </>
                      )}
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      onClick={handleRefreshLiveView}
                      className="px-6"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh Live View
                    </Button>
                  </div>
                </div>
              )}

              {successMessage && (
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    {successMessage}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Section Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Website Sections Overview</CardTitle>
          <CardDescription>All available sections and their current images</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {pageSections.map((section) => {
              const sectionImages = groupedImages[section.value] || [];
              return (
                <div key={section.value} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{section.label}</div>
                    <div className="text-sm text-muted-foreground">{section.description}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={sectionImages.length > 0 ? "default" : "secondary"}>
                      {sectionImages.length} images
                    </Badge>
                    {sectionImages.slice(0, 3).map((image, index) => (
                      <img
                        key={image.id}
                        src={image.image_url}
                        alt={image.image_name}
                        className="w-8 h-8 object-cover rounded border"
                      />
                    ))}
                    {sectionImages.length > 3 && (
                      <div className="w-8 h-8 bg-muted rounded border flex items-center justify-center text-xs">
                        +{sectionImages.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
