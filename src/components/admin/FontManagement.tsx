
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, Save, RotateCcw, Eye } from 'lucide-react';

interface FontSettings {
  heading_font: string;
  subheading_font: string;
  body_font: string;
}

const FONT_OPTIONS = [
  { value: 'inter', label: 'Inter', family: 'Inter, sans-serif', style: 'Modern Sans-serif', category: 'sans-serif' },
  { value: 'roboto', label: 'Roboto', family: 'Roboto, sans-serif', style: 'Clean Sans-serif', category: 'sans-serif' },
  { value: 'open-sans', label: 'Open Sans', family: 'Open Sans, sans-serif', style: 'Friendly Sans-serif', category: 'sans-serif' },
  { value: 'lato', label: 'Lato', family: 'Lato, sans-serif', style: 'Humanist Sans-serif', category: 'sans-serif' },
  { value: 'montserrat', label: 'Montserrat', family: 'Montserrat, sans-serif', style: 'Geometric Sans-serif', category: 'sans-serif' },
  { value: 'poppins', label: 'Poppins', family: 'Poppins, sans-serif', style: 'Rounded Sans-serif', category: 'sans-serif' },
  { value: 'source-sans', label: 'Source Sans Pro', family: 'Source Sans Pro, sans-serif', style: 'Professional Sans-serif', category: 'sans-serif' },
  { value: 'nunito', label: 'Nunito', family: 'Nunito, sans-serif', style: 'Soft Sans-serif', category: 'sans-serif' },
  { value: 'playfair', label: 'Playfair Display', family: 'Playfair Display, serif', style: 'Elegant Serif', category: 'serif' },
  { value: 'merriweather', label: 'Merriweather', family: 'Merriweather, serif', style: 'Reading Serif', category: 'serif' },
  { value: 'berkshire', label: 'Berkshire Swash', family: 'Berkshire Swash, cursive', style: 'Decorative Script', category: 'cursive' }
];

export const FontManagement = () => {
  const [fontSettings, setFontSettings] = useState<FontSettings>({
    heading_font: 'inter',
    subheading_font: 'inter',
    body_font: 'inter'
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadFontSettings();
  }, []);

  useEffect(() => {
    if (previewMode) {
      applyFonts();
    }
  }, [fontSettings, previewMode]);

  const loadFontSettings = async () => {
    setLoading(true);
    try {
      // Try to load from localStorage first
      const saved = localStorage.getItem('supersaaf_font_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        setFontSettings(parsed);
      } else {
        // Load from database as fallback
        const { data, error } = await supabase
          .from('contact_details')
          .select('label, value')
          .eq('type', 'font_setting')
          .eq('is_active', true);

        if (error) throw error;

        if (data && data.length > 0) {
          const settings: Partial<FontSettings> = {};
          data.forEach(item => {
            if (item.label === 'heading_font') settings.heading_font = item.value;
            if (item.label === 'subheading_font') settings.subheading_font = item.value;
            if (item.label === 'body_font') settings.body_font = item.value;
          });
          
          setFontSettings(prev => ({ ...prev, ...settings }));
          // Save to localStorage for faster access
          localStorage.setItem('supersaaf_font_settings', JSON.stringify({ ...fontSettings, ...settings }));
        }
      }
    } catch (error) {
      console.error('Error loading font settings:', error);
      toast({
        title: "Error",
        description: "Failed to load font settings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const saveFontSettings = async () => {
    setSaving(true);
    try {
      // Save to localStorage
      localStorage.setItem('supersaaf_font_settings', JSON.stringify(fontSettings));
      
      // Save to database
      await saveToDatabase();

      // Apply fonts immediately
      applyFonts();

      // Dispatch custom event to trigger font updates across the app
      window.dispatchEvent(new CustomEvent('fontChanged', { detail: fontSettings }));

      toast({
        title: "Success",
        description: "Font settings saved and applied successfully",
      });
    } catch (error) {
      console.error('Error saving font settings:', error);
      toast({
        title: "Error",
        description: "Failed to save font settings",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const saveToDatabase = async () => {
    try {
      const fontEntries = [
        { type: 'font_setting', label: 'heading_font', value: fontSettings.heading_font },
        { type: 'font_setting', label: 'subheading_font', value: fontSettings.subheading_font },
        { type: 'font_setting', label: 'body_font', value: fontSettings.body_font }
      ];

      // Delete existing font settings
      await supabase
        .from('contact_details')
        .delete()
        .eq('type', 'font_setting');

      // Insert new font settings
      const { error } = await supabase
        .from('contact_details')
        .insert(fontEntries.map((entry, index) => ({
          ...entry,
          display_order: index + 1,
          is_active: true
        })));

      if (error) throw error;
    } catch (error) {
      console.error('Error saving to database:', error);
      throw error;
    }
  };

  const resetToDefaults = () => {
    setFontSettings({
      heading_font: 'inter',
      subheading_font: 'inter',
      body_font: 'inter'
    });
    toast({
      title: "Reset",
      description: "Font settings reset to defaults",
    });
  };

  const applyFonts = () => {
    const root = document.documentElement;
    const headingFont = FONT_OPTIONS.find(f => f.value === fontSettings.heading_font)?.family || 'Inter, sans-serif';
    const subheadingFont = FONT_OPTIONS.find(f => f.value === fontSettings.subheading_font)?.family || 'Inter, sans-serif';
    const bodyFont = FONT_OPTIONS.find(f => f.value === fontSettings.body_font)?.family || 'Inter, sans-serif';

    root.style.setProperty('--font-heading', headingFont);
    root.style.setProperty('--font-subheading', subheadingFont);
    root.style.setProperty('--font-body', bodyFont);

    // Force immediate font application
    document.body.style.fontFamily = bodyFont;
    
    // Trigger a reflow
    document.body.offsetHeight;

    console.log('Fonts applied:', { headingFont, subheadingFont, bodyFont });
  };

  const getFontInfo = (fontValue: string) => {
    return FONT_OPTIONS.find(f => f.value === fontValue) || FONT_OPTIONS[0];
  };

  const togglePreviewMode = () => {
    setPreviewMode(!previewMode);
    if (!previewMode) {
      applyFonts();
      toast({
        title: "Preview Mode",
        description: "Font changes are now being previewed. Save to apply permanently.",
      });
    } else {
      // Reload current fonts
      loadFontSettings();
      toast({
        title: "Preview Disabled",
        description: "Reverted to saved font settings.",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-heading">Font Management</h2>
          <p className="text-muted-foreground font-body">Customize fonts for different text elements across your website</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={togglePreviewMode}
            className={previewMode ? "bg-primary text-primary-foreground" : ""}
          >
            <Eye className="w-4 h-4 mr-2" />
            {previewMode ? "Exit Preview" : "Preview Changes"}
          </Button>
          <Button variant="outline" onClick={resetToDefaults}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
          <Button onClick={saveFontSettings} disabled={saving}>
            {saving ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Font Configuration</CardTitle>
            <CardDescription className="font-body">Select fonts for different text elements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { key: 'heading_font', label: 'Heading Font', description: 'For main titles and headings (H1-H6)' },
              { key: 'subheading_font', label: 'Sub-heading Font', description: 'For sub-titles and medium text' },
              { key: 'body_font', label: 'Body Text Font', description: 'For paragraphs and general content' }
            ].map(({ key, label, description }) => {
              const currentFont = getFontInfo(fontSettings[key as keyof FontSettings]);
              return (
                <div key={key} className="space-y-3">
                  <div>
                    <Label htmlFor={key} className="font-subheading">{label}</Label>
                    <p className="text-sm text-muted-foreground font-body">{description}</p>
                  </div>
                  <Select
                    value={fontSettings[key as keyof FontSettings]}
                    onValueChange={(value) => setFontSettings(prev => ({ ...prev, [key]: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue>
                        <div className="flex items-center justify-between w-full">
                          <span style={{ fontFamily: currentFont.family }}>
                            {currentFont.label}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {currentFont.style}
                          </span>
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {FONT_OPTIONS.map((font) => (
                        <SelectItem key={font.value} value={font.value}>
                          <div className="flex flex-col items-start">
                            <span style={{ fontFamily: font.family, fontSize: '14px' }}>
                              {font.label}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {font.style} • {font.category}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Live Preview</CardTitle>
            <CardDescription className="font-body">See how your selected fonts will look</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 border rounded-lg bg-muted/20">
              <p className="text-sm text-muted-foreground mb-3 font-body">Heading Example:</p>
              <h1 
                className="text-3xl font-bold mb-2 font-heading"
                style={{ fontFamily: getFontInfo(fontSettings.heading_font).family }}
              >
                Welcome to SuperSaaf
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                Font: {getFontInfo(fontSettings.heading_font).label} ({getFontInfo(fontSettings.heading_font).style})
              </p>
            </div>

            <div className="p-4 border rounded-lg bg-muted/20">
              <p className="text-sm text-muted-foreground mb-3 font-body">Sub-heading Example:</p>
              <h2 
                className="text-xl font-semibold mb-2 font-subheading"
                style={{ fontFamily: getFontInfo(fontSettings.subheading_font).family }}
              >
                High-Quality Cleaning Products
              </h2>
              <p className="text-xs text-muted-foreground font-body">
                Font: {getFontInfo(fontSettings.subheading_font).label} ({getFontInfo(fontSettings.subheading_font).style})
              </p>
            </div>

            <div className="p-4 border rounded-lg bg-muted/20">
              <p className="text-sm text-muted-foreground mb-3 font-body">Body Text Example:</p>
              <p 
                className="text-base leading-relaxed mb-2 font-body"
                style={{ fontFamily: getFontInfo(fontSettings.body_font).family }}
              >
                SuperSaaf provides premium cleaning solutions for your home and office. 
                Our products are designed to deliver exceptional results while being 
                environmentally friendly and safe for your family. Experience the power 
                of coconut-based cleaning technology.
              </p>
              <p className="text-xs text-muted-foreground font-body">
                Font: {getFontInfo(fontSettings.body_font).label} ({getFontInfo(fontSettings.body_font).style})
              </p>
            </div>

            {previewMode && (
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                <p className="text-sm text-primary font-medium font-body">
                  🎨 Preview Mode Active - Changes are visible across the website
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
