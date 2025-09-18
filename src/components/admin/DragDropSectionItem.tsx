
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GripVertical, Edit, Eye, EyeOff } from 'lucide-react';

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

interface DragDropSectionItemProps {
  section: ContentSection;
  onEdit: (section: ContentSection) => void;
  onToggleStatus: (id: string, currentStatus: boolean) => void;
}

export const DragDropSectionItem = ({ section, onEdit, onToggleStatus }: DragDropSectionItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getSectionTypeColor = (type: string) => {
    switch (type) {
      case 'hero': return 'bg-blue-100 text-blue-800';
      case 'about': return 'bg-green-100 text-green-800';
      case 'services': return 'bg-purple-100 text-purple-800';
      case 'blog': return 'bg-orange-100 text-orange-800';
      case 'instagram': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card ref={setNodeRef} style={style} className={isDragging ? 'shadow-lg' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              className="cursor-grab active:cursor-grabbing"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="w-5 h-5 text-muted-foreground" />
            </button>
            <div>
              <CardTitle className="text-lg">{section.title || section.section_name}</CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                <Badge className={getSectionTypeColor(section.section_type)}>
                  {section.section_type.replace('_', ' ')}
                </Badge>
                <Badge variant={section.is_active ? 'default' : 'secondary'}>
                  {section.is_active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleStatus(section.id, section.is_active)}
            >
              {section.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={() => onEdit(section)}>
              <Edit className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {section.content || 'No content'}
        </p>
      </CardContent>
    </Card>
  );
};
