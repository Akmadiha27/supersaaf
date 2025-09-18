
import { useEffect } from 'react';

const FONT_OPTIONS = [
  { value: 'inter', label: 'Inter', family: 'Inter, sans-serif' },
  { value: 'roboto', label: 'Roboto', family: 'Roboto, sans-serif' },
  { value: 'open-sans', label: 'Open Sans', family: 'Open Sans, sans-serif' },
  { value: 'lato', label: 'Lato', family: 'Lato, sans-serif' },
  { value: 'montserrat', label: 'Montserrat', family: 'Montserrat, sans-serif' },
  { value: 'poppins', label: 'Poppins', family: 'Poppins, sans-serif' },
  { value: 'playfair', label: 'Playfair Display', family: 'Playfair Display, serif' },
  { value: 'merriweather', label: 'Merriweather', family: 'Merriweather, serif' },
  { value: 'source-sans', label: 'Source Sans Pro', family: 'Source Sans Pro, sans-serif' },
  { value: 'nunito', label: 'Nunito', family: 'Nunito, sans-serif' },
  { value: 'berkshire', label: 'Berkshire Swash', family: 'Berkshire Swash, cursive' }
];

export const useFontLoader = () => {
  useEffect(() => {
    const loadFonts = () => {
      try {
        const saved = localStorage.getItem('supersaaf_font_settings');
        if (saved) {
          const fontSettings = JSON.parse(saved);
          
          const root = document.documentElement;
          const headingFont = FONT_OPTIONS.find(f => f.value === fontSettings.heading_font)?.family || 'Inter, sans-serif';
          const subheadingFont = FONT_OPTIONS.find(f => f.value === fontSettings.subheading_font)?.family || 'Inter, sans-serif';
          const bodyFont = FONT_OPTIONS.find(f => f.value === fontSettings.body_font)?.family || 'Inter, sans-serif';

          root.style.setProperty('--font-heading', headingFont);
          root.style.setProperty('--font-subheading', subheadingFont);
          root.style.setProperty('--font-body', bodyFont);
          
          // Force immediate font application with higher priority
          document.body.style.setProperty('font-family', bodyFont, 'important');
          
          // Apply to all elements immediately
          const style = document.createElement('style');
          style.id = 'supersaaf-fonts';
          style.textContent = `
            :root {
              --font-heading: ${headingFont} !important;
              --font-subheading: ${subheadingFont} !important;
              --font-body: ${bodyFont} !important;
            }
            .font-updated * {
              transition: font-family 0.2s ease !important;
            }
          `;
          
          // Remove any existing style tag
          const existingStyle = document.getElementById('supersaaf-fonts');
          if (existingStyle) {
            existingStyle.remove();
          }
          
          document.head.appendChild(style);
          
          // Add class to body to trigger font updates
          document.body.classList.add('font-updated');
          
          // Trigger a reflow to ensure fonts are applied
          document.body.offsetHeight;
          
          console.log('🎨 Fonts loaded successfully:', { headingFont, subheadingFont, bodyFont });
        }
      } catch (error) {
        console.error('Error loading fonts:', error);
      }
    };

    // Initial load
    loadFonts();
    
    // Listen for storage changes (when fonts are updated in admin)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'supersaaf_font_settings') {
        console.log('🔄 Font settings changed via storage');
        loadFonts();
      }
    };
    
    // Listen for custom font change events
    const handleFontChangeEvent = (e: CustomEvent) => {
      console.log('🔄 Font settings changed via custom event', e.detail);
      loadFonts();
    };
    
    // Listen for focus events to reload fonts when switching tabs
    const handleFocus = () => {
      loadFonts();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('fontChanged', handleFontChangeEvent as EventListener);
    window.addEventListener('focus', handleFocus);
    
    // Clean up function
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('fontChanged', handleFontChangeEvent as EventListener);
      window.removeEventListener('focus', handleFocus);
      
      // Clean up style tag
      const styleTag = document.getElementById('supersaaf-fonts');
      if (styleTag) {
        styleTag.remove();
      }
      
      document.body.classList.remove('font-updated');
    };
  }, []);

  // Return a function to manually trigger font loading
  return {
    loadFonts: () => {
      const saved = localStorage.getItem('supersaaf_font_settings');
      if (saved) {
        const event = new CustomEvent('fontChanged', { detail: JSON.parse(saved) });
        window.dispatchEvent(event);
      }
    }
  };
};
