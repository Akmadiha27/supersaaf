
import React from 'react';
import { useWebsiteImages } from '@/hooks/useWebsiteImages';

interface DynamicImageSectionProps {
  section: string;
  title?: string;
  description?: string;
  className?: string;
  imageClassName?: string;
  layout?: 'grid' | 'carousel' | 'single' | 'gallery';
  columns?: number;
}

export const DynamicImageSection: React.FC<DynamicImageSectionProps> = ({
  section,
  title,
  description,
  className = "",
  imageClassName = "",
  layout = 'grid',
  columns = 3
}) => {
  const { images, loading } = useWebsiteImages();
  
  const sectionImages = images[section] || [];
  
  if (loading) {
    return (
      <section className={`py-16 px-4 ${className}`}>
        <div className="max-w-6xl mx-auto">
          {title && (
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
              {description && (
                <p className="text-lg text-muted-foreground">{description}</p>
              )}
            </div>
          )}
          <div className={`grid grid-cols-1 md:grid-cols-${columns} gap-6`}>
            {[...Array(columns)].map((_, i) => (
              <div key={i} className="aspect-square bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!sectionImages.length) {
    return null;
  }

  const renderImages = () => {
    switch (layout) {
      case 'single':
        return (
          <div className="max-w-4xl mx-auto">
            <img
              src={sectionImages[0].image_url}
              alt={sectionImages[0].alt_text || sectionImages[0].image_name}
              className={`w-full h-auto rounded-lg shadow-lg ${imageClassName}`}
            />
          </div>
        );
      
      case 'gallery':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sectionImages.map((image) => (
              <div key={image.id} className="aspect-square overflow-hidden rounded-lg group">
                <img
                  src={image.image_url}
                  alt={image.alt_text || image.image_name}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${imageClassName}`}
                />
              </div>
            ))}
          </div>
        );
      
      case 'carousel':
        return (
          <div className="flex gap-6 overflow-x-auto pb-4">
            {sectionImages.map((image) => (
              <div key={image.id} className="flex-shrink-0 w-80">
                <img
                  src={image.image_url}
                  alt={image.alt_text || image.image_name}
                  className={`w-full h-60 object-cover rounded-lg ${imageClassName}`}
                />
                {image.image_name && (
                  <p className="text-center mt-2 text-sm text-muted-foreground">
                    {image.image_name}
                  </p>
                )}
              </div>
            ))}
          </div>
        );
      
      default: // grid
        return (
          <div className={`grid grid-cols-1 md:grid-cols-${columns} gap-6`}>
            {sectionImages.map((image) => (
              <div key={image.id} className="group">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={image.image_url}
                    alt={image.alt_text || image.image_name}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${imageClassName}`}
                  />
                </div>
                {image.image_name && (
                  <p className="text-center mt-2 text-sm text-muted-foreground">
                    {image.image_name}
                  </p>
                )}
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <section className={`py-16 px-4 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {title && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
            {description && (
              <p className="text-lg text-muted-foreground">{description}</p>
            )}
          </div>
        )}
        {renderImages()}
      </div>
    </section>
  );
};
