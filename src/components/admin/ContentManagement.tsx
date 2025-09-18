
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageManagement } from './ImageManagement';
import { BlogManagement } from './BlogManagement';
import { InstagramManagement } from './InstagramManagement';
import { HeroSlideshowManagement } from './HeroSlideshowManagement';
import { DragDropContentBuilder } from './DragDropContentBuilder';

export default function ContentManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-heading">Content Management</h1>
        <p className="text-muted-foreground font-body">
          Manage all website content including hero slideshow, images, blogs, and dynamic sections
        </p>
      </div>

      <Tabs defaultValue="slideshow" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="slideshow" className="font-body">Hero Slideshow</TabsTrigger>
          <TabsTrigger value="images" className="font-body">Images</TabsTrigger>
          <TabsTrigger value="blogs" className="font-body">Blogs</TabsTrigger>
          <TabsTrigger value="instagram" className="font-body">Instagram</TabsTrigger>
          <TabsTrigger value="builder" className="font-body">Page Builder</TabsTrigger>
        </TabsList>

        <TabsContent value="slideshow">
          <HeroSlideshowManagement />
        </TabsContent>

        <TabsContent value="images">
          <ImageManagement />
        </TabsContent>

        <TabsContent value="blogs">
          <BlogManagement />
        </TabsContent>

        <TabsContent value="instagram">
          <InstagramManagement />
        </TabsContent>

        <TabsContent value="builder">
          <DragDropContentBuilder />
        </TabsContent>
      </Tabs>
    </div>
  );
}
