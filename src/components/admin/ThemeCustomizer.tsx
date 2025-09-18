
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Palette, Type, Layout, Save, RotateCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const ThemeCustomizer = () => {
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');
  const [secondaryColor, setSecondaryColor] = useState('#64748b');
  const [fontSize, setFontSize] = useState([16]);
  const [darkMode, setDarkMode] = useState(false);
  const [fontFamily, setFontFamily] = useState('inter');
  const [fullWidthLayout, setFullWidthLayout] = useState(false);
  const [stickyHeader, setStickyHeader] = useState(false);
  const [showBreadcrumbs, setShowBreadcrumbs] = useState(true);
  const { toast } = useToast();
  
  const applyButtonRef = useRef<HTMLButtonElement>(null);

  const scrollToApplyButton = () => {
    if (applyButtonRef.current) {
      applyButtonRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }
  };

  const handleSave = async () => {
    try {
      // Here you would typically save the theme settings to your backend
      const themeSettings = {
        primaryColor,
        secondaryColor,
        fontSize: fontSize[0],
        darkMode,
        fontFamily,
        fullWidthLayout,
        stickyHeader,
        showBreadcrumbs
      };

      console.log('Saving theme settings:', themeSettings);
      
      // Apply CSS custom properties to the root element
      const root = document.documentElement;
      root.style.setProperty('--primary-color', primaryColor);
      root.style.setProperty('--secondary-color', secondaryColor);
      root.style.setProperty('--base-font-size', `${fontSize[0]}px`);
      root.style.setProperty('--font-family', fontFamily);
      
      if (darkMode) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }

      toast({
        title: "Theme Updated Successfully",
        description: "Your theme changes have been applied to the website",
      });
    } catch (error) {
      console.error('Error saving theme:', error);
      toast({
        title: "Error",
        description: "Failed to save theme settings",
        variant: "destructive",
      });
    }
  };

  const handleReset = () => {
    setPrimaryColor('#3b82f6');
    setSecondaryColor('#64748b');
    setFontSize([16]);
    setDarkMode(false);
    setFontFamily('inter');
    setFullWidthLayout(false);
    setStickyHeader(false);
    setShowBreadcrumbs(true);
    
    // Reset CSS custom properties
    const root = document.documentElement;
    root.style.removeProperty('--primary-color');
    root.style.removeProperty('--secondary-color');
    root.style.removeProperty('--base-font-size');
    root.style.removeProperty('--font-family');
    root.classList.remove('dark');
    
    toast({
      title: "Theme Reset",
      description: "All theme settings have been reset to defaults",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Theme Customizer</h2>
          <p className="text-muted-foreground">Customize your website's appearance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={scrollToApplyButton}>
            <Save className="w-4 h-4 mr-2" />
            Go to Apply
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs defaultValue="colors" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="colors">Colors</TabsTrigger>
              <TabsTrigger value="typography">Typography</TabsTrigger>
              <TabsTrigger value="layout">Layout</TabsTrigger>
            </TabsList>
            
            <TabsContent value="colors" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Color Scheme
                  </CardTitle>
                  <CardDescription>
                    Choose your brand colors
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="primary-color">Primary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primary-color"
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-16 h-10"
                      />
                      <Input
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        placeholder="#3b82f6"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondary-color">Secondary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondary-color"
                        type="color"
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        className="w-16 h-10"
                      />
                      <Input
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        placeholder="#64748b"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={darkMode}
                      onCheckedChange={setDarkMode}
                    />
                    <Label>Enable Dark Mode</Label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="typography" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    Typography
                  </CardTitle>
                  <CardDescription>
                    Customize fonts and text styling
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Font Family</Label>
                    <Select value={fontFamily} onValueChange={setFontFamily}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inter">Inter</SelectItem>
                        <SelectItem value="roboto">Roboto</SelectItem>
                        <SelectItem value="open-sans">Open Sans</SelectItem>
                        <SelectItem value="poppins">Poppins</SelectItem>
                        <SelectItem value="lato">Lato</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Base Font Size: {fontSize[0]}px</Label>
                    <Slider
                      value={fontSize}
                      onValueChange={setFontSize}
                      max={24}
                      min={12}
                      step={1}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="layout" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layout className="w-4 h-4" />
                    Layout Options
                  </CardTitle>
                  <CardDescription>
                    Configure layout and spacing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Switch 
                      checked={fullWidthLayout}
                      onCheckedChange={setFullWidthLayout}
                    />
                    <Label>Full-width layout</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch 
                      checked={stickyHeader}
                      onCheckedChange={setStickyHeader}
                    />
                    <Label>Sticky header</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch 
                      checked={showBreadcrumbs}
                      onCheckedChange={setShowBreadcrumbs}
                    />
                    <Label>Show breadcrumbs</Label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
              <CardDescription>
                See how your changes look
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className="border rounded-lg p-4 space-y-3"
                style={{ 
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  color: darkMode ? '#ffffff' : '#000000',
                  fontFamily: fontFamily,
                  fontSize: `${fontSize[0]}px`
                }}
              >
                <div 
                  className="w-full h-8 rounded"
                  style={{ backgroundColor: primaryColor }}
                />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-3/4" />
                  <div className="h-4 bg-gray-300 rounded w-1/2" />
                  <div className="h-4 bg-gray-300 rounded w-2/3" />
                </div>
                <div 
                  className="w-20 h-8 rounded"
                  style={{ backgroundColor: secondaryColor }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Fixed Apply Button at Bottom */}
      <div className="sticky bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t p-4 mt-8">
        <div className="flex justify-center">
          <Button 
            ref={applyButtonRef}
            onClick={handleSave}
            size="lg"
            className="min-w-[200px]"
          >
            <Save className="w-4 h-4 mr-2" />
            Apply Theme Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomizer;
