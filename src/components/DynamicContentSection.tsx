import React from 'react';
import { useContentSections } from '@/hooks/useContentSections';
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
interface DynamicContentSectionProps {
  sectionName: string;
  className?: string;
}
const renderSection = (section: ContentSection) => {
  switch (section.section_type) {
    case 'hero':
      return;
    case 'text':
      return <div className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            {section.title && <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                {section.title}
              </h2>}
            {section.content && <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed">{section.content}</p>
              </div>}
          </div>
        </div>;
    case 'image':
      return <div className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            {section.title && <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                {section.title}
              </h2>}
            {section.image_url && <div className="relative rounded-lg overflow-hidden">
                <img src={section.image_url} alt={section.title || ''} className="w-full h-auto" />
              </div>}
            {section.content && <p className="text-lg text-center mt-6 text-muted-foreground">
                {section.content}
              </p>}
          </div>
        </div>;
    default:
      return null;
  }
};
export const DynamicContentSection: React.FC<DynamicContentSectionProps> = ({
  sectionName,
  className = ""
}) => {
  const {
    getSectionByName,
    loading
  } = useContentSections();
  if (loading) {
    return <div className="py-16 text-center">Loading...</div>;
  }
  const section = getSectionByName(sectionName);
  if (!section) {
    return null;
  }
  return <section className={className}>
      {renderSection(section)}
    </section>;
};
export default DynamicContentSection;