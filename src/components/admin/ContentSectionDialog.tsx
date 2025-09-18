
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { FileUpload } from '@/components/ui/file-upload';

interface ContentSection {
  id: string;
  section_name: string;
  section_type: string;
  title?: string;
  content?: string;
  image_url?: string;
  display_order: number;
  is_active: boolean;
}

interface ContentSectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  section: ContentSection | null;
  onSave: (data: Partial<ContentSection>) => void;
}

const sectionTypes = [
  { value: 'hero', label: 'Hero Section' },
  { value: 'about', label: 'About Section' },
  { value: 'services', label: 'Services Section' },
  { value: 'blog', label: 'Blog Section' },
  { value: 'instagram', label: 'Instagram Section' },
];

export const ContentSectionDialog = ({ open, onOpenChange, section, onSave }: ContentSectionDialogProps) => {
  const [formData, setFormData] = useState({
    section_name: '',
    section_type: '',
    title: '',
    content: '',
    image_url: '',
    is_active: true,
  });

  useEffect(() => {
    if (section) {
      setFormData({
        section_name: section.section_name,
        section_type: section.section_type,
        title: section.title || '',
        content: section.content || '',
        image_url: section.image_url || '',
        is_active: section.is_active,
      });
    } else {
      setFormData({
        section_name: '',
        section_type: '',
        title: '',
        content: '',
        image_url: '',
        is_active: true,
      });
    }
  }, [section]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {section ? 'Edit Content Section' : 'Add New Content Section'}
          </DialogTitle>
          <DialogDescription>
            Configure the content section that will appear on your website
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="section_name">Section Name</Label>
              <Input
                id="section_name"
                value={formData.section_name}
                onChange={(e) => setFormData({ ...formData, section_name: e.target.value })}
                placeholder="e.g., hero, about-us"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="section_type">Section Type</Label>
              <Select
                value={formData.section_type}
                onValueChange={(value) => setFormData({ ...formData, section_type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select section type" />
                </SelectTrigger>
                <SelectContent>
                  {sectionTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Section title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Section content"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <FileUpload
              bucket="website-images"
              value={formData.image_url}
              onChange={(url) => setFormData({ ...formData, image_url: url || '' })}
              label="Image"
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
              {section ? 'Update Section' : 'Create Section'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
