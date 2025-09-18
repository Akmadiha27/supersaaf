import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { FileUpload } from '@/components/ui/file-upload';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Edit, Trash2, GripVertical, Eye } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SlideshowItem {
  id: string;
  title: string;
  content?: string;
  image_url?: string;
  display_order: number;
  is_active: boolean;
  section_name: string;
  section_type: string;
}

const SortableSlideItem = ({ 
  slide, 
  onEdit, 
  onDelete, 
  onToggleStatus 
}: { 
  slide: SlideshowItem;
  onEdit: (slide: SlideshowItem) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: boolean) => void;
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ 
    id: slide.id 
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div {...listeners} className="cursor-grab hover:cursor-grabbing">
              <GripVertical className="h-5 w-5 text-muted-foreground" />
            </div>
            
            {slide.image_url && (
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                <img 
                  src={slide.image_url} 
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">{slide.title}</h3>
                <Badge variant={slide.is_active ? "default" : "secondary"}>
                  {slide.is_active ? "Active" : "Inactive"}
                </Badge>
              </div>
              {slide.content && (
                <p className="text-sm text-muted-foreground line-clamp-2">{slide.content}</p>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleStatus(slide.id, slide.is_active)}
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(slide)}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(slide.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const SlideDialog = ({ 
  open, 
  onOpenChange, 
  slide, 
  onSave 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slide: SlideshowItem | null;
  onSave: (data: any) => void;
}) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    is_active: true,
  });

  useEffect(() => {
    if (slide) {
      setFormData({
        title: slide.title,
        content: slide.content || '',
        image_url: slide.image_url || '',
        is_active: slide.is_active,
      });
    } else {
      setFormData({
        title: '',
        content: '',
        image_url: '',
        is_active: true,
      });
    }
  }, [slide]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {slide ? 'Edit Slide' : 'Add New Slide'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Main headline"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Description</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Slide description"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <FileUpload
              bucket="website-images"
              value={formData.image_url}
              onChange={(url) => setFormData({ ...formData, image_url: url || '' })}
              label="Slide Image"
              accept="image/*"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
            />
            <Label htmlFor="is_active">Active on website</Label>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {slide ? 'Update Slide' : 'Create Slide'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export const HeroSlideshowManagement = () => {
  const [slides, setSlides] = useState<SlideshowItem[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<SlideshowItem | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchSlides = async () => {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .eq('section_name', 'hero_slideshow')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setSlides(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch slideshow items",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();

    const channel = supabase
      .channel('hero_slideshow_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'content_sections',
        filter: 'section_name=eq.hero_slideshow'
      }, () => {
        fetchSlides();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over || active.id === over.id) return;

    const oldIndex = slides.findIndex(slide => slide.id === active.id);
    const newIndex = slides.findIndex(slide => slide.id === over.id);

    const newSlides = [...slides];
    const [movedSlide] = newSlides.splice(oldIndex, 1);
    newSlides.splice(newIndex, 0, movedSlide);

    const updatedSlides = newSlides.map((slide, index) => ({
      ...slide,
      display_order: index + 1
    }));

    setSlides(updatedSlides);

    try {
      for (const slide of updatedSlides) {
        const { error } = await supabase
          .from('content_sections')
          .update({ display_order: slide.display_order })
          .eq('id', slide.id);
        
        if (error) throw error;
      }

      toast({
        title: "Success",
        description: "Slide order updated successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update slide order",
        variant: "destructive",
      });
    }
  };

  const handleSave = async (slideData: any) => {
    try {
      if (editingSlide) {
        const { error } = await supabase
          .from('content_sections')
          .update(slideData)
          .eq('id', editingSlide.id);

        if (error) throw error;
      } else {
        const newSlideData = {
          ...slideData,
          section_name: 'hero_slideshow',
          section_type: 'hero',
          display_order: slides.length + 1,
        };

        const { error } = await supabase
          .from('content_sections')
          .insert([newSlideData]);

        if (error) throw error;
      }

      await fetchSlides();
      setDialogOpen(false);
      setEditingSlide(null);

      toast({
        title: "Success",
        description: `Slide ${editingSlide ? 'updated' : 'created'} successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: `Failed to ${editingSlide ? 'update' : 'create'} slide`,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (slide: SlideshowItem) => {
    setEditingSlide(slide);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from('content_sections')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Slide deleted successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete slide",
        variant: "destructive",
      });
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('content_sections')
        .update({ is_active: !currentStatus })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Slide ${!currentStatus ? 'activated' : 'deactivated'} successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update slide status",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="p-6">Loading slideshow management...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Hero Slideshow Management</h2>
          <p className="text-muted-foreground">
            Manage hero section slideshow items. Auto-advances every 5 seconds.
          </p>
        </div>
        <Button onClick={() => { setEditingSlide(null); setDialogOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Slide
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Slideshow Items</CardTitle>
          <CardDescription>
            Drag and drop to reorder slides. The first slide will be displayed initially.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {slides.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No slides created yet. Add your first slide to get started.
            </div>
          ) : (
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={slides.map(s => s.id)} strategy={verticalListSortingStrategy}>
                {slides.map((slide) => (
                  <SortableSlideItem
                    key={slide.id}
                    slide={slide}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </CardContent>
      </Card>

      <SlideDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        slide={editingSlide}
        onSave={handleSave}
      />
    </div>
  );
};