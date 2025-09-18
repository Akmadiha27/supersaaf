
import React, { useState, useEffect } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Save, Eye, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { DragDropSectionItem } from './DragDropSectionItem';
import { ContentSectionDialog } from './ContentSectionDialog';

interface ContentSection {
  id: string;
  section_name: string;
  section_type: string;
  title?: string;
  content?: string;
  image_url?: string;
  video_url?: string;
  display_order: number;
  is_active: boolean;
}

export const DragDropContentBuilder = () => {
  const [sections, setSections] = useState<ContentSection[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<ContentSection | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchSections = async () => {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setSections(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch content sections",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();

    // Set up real-time subscription
    const channel = supabase
      .channel('content_sections_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'content_sections'
      }, () => {
        fetchSections();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over || active.id === over.id) {
      setActiveId(null);
      return;
    }

    const oldIndex = sections.findIndex(section => section.id === active.id);
    const newIndex = sections.findIndex(section => section.id === over.id);

    const newSections = [...sections];
    const [movedSection] = newSections.splice(oldIndex, 1);
    newSections.splice(newIndex, 0, movedSection);

    const updatedSections = newSections.map((section, index) => ({
      ...section,
      display_order: index + 1
    }));

    setSections(updatedSections);
    setActiveId(null);

    try {
      for (const section of updatedSections) {
        const { error } = await supabase
          .from('content_sections')
          .update({ display_order: section.display_order })
          .eq('id', section.id);
        
        if (error) throw error;
      }

      toast({
        title: "Success",
        description: "Section order updated successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update section order",
        variant: "destructive",
      });
    }
  };

  const toggleSectionStatus = async (sectionId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('content_sections')
        .update({ is_active: !currentStatus })
        .eq('id', sectionId);

      if (error) throw error;

      setSections(sections.map(section => 
        section.id === sectionId 
          ? { ...section, is_active: !currentStatus }
          : section
      ));

      toast({
        title: "Success",
        description: `Section ${!currentStatus ? 'activated' : 'deactivated'} successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update section status",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (section: ContentSection) => {
    setEditingSection(section);
    setDialogOpen(true);
  };

  const handleSave = async (sectionData: Partial<ContentSection>) => {
    try {
      if (editingSection) {
        const { error } = await supabase
          .from('content_sections')
          .update(sectionData)
          .eq('id', editingSection.id);

        if (error) throw error;
      } else {
        const newSectionData = {
          section_name: sectionData.section_name!,
          section_type: sectionData.section_type!,
          title: sectionData.title,
          content: sectionData.content,
          image_url: sectionData.image_url,
          video_url: sectionData.video_url,
          display_order: sections.length + 1,
          is_active: true
        };

        const { error } = await supabase
          .from('content_sections')
          .insert([newSectionData]);

        if (error) throw error;
      }

      await fetchSections();
      setDialogOpen(false);
      setEditingSection(null);

      toast({
        title: "Success",
        description: `Section ${editingSection ? 'updated' : 'created'} successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: `Failed to ${editingSection ? 'update' : 'create'} section`,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="h-full flex flex-col space-y-6 p-6">
      <div className="flex justify-between items-center flex-shrink-0">
        <div>
          <h2 className="text-2xl font-bold">Drag & Drop Content Builder</h2>
          <p className="text-muted-foreground">Drag sections to reorder them on your website</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => window.open('/', '_blank')}>
            <Eye className="w-4 h-4 mr-2" />
            Preview Website
          </Button>
          <Button onClick={() => { setEditingSection(null); setDialogOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Section
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 h-[calc(100vh-200px)]">
        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4 pr-4">
              {sections.map((section) => (
                <DragDropSectionItem
                  key={section.id}
                  section={section}
                  onEdit={handleEdit}
                  onToggleStatus={toggleSectionStatus}
                />
              ))}
            </div>
          </SortableContext>
          
          <DragOverlay>
            {activeId ? (
              <div className="bg-background border-2 border-dashed border-primary rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">
                    {sections.find(s => s.id === activeId)?.title}
                  </h3>
                  <Badge variant="secondary">Moving...</Badge>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </ScrollArea>

      <ContentSectionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        section={editingSection}
        onSave={handleSave}
      />
    </div>
  );
};
