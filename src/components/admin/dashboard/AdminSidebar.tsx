
import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, Package, MessageSquare, ShoppingCart, Image, Phone, BarChart3, 
  Video, Palette, Type, Home, ImageIcon, FileText, Search, Brush, PlayCircle, Instagram 
} from 'lucide-react';

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  isSuperAdmin: boolean;
}

export const AdminSidebar = ({ activeTab, onTabChange, isSuperAdmin }: AdminSidebarProps) => {
  return (
    <div className="w-64 border-r min-h-[calc(100vh-4rem)] bg-muted/30">
      <div className="p-4">
        <Tabs value={activeTab} onValueChange={onTabChange} orientation="vertical">
          <TabsList className="grid w-full grid-cols-1 gap-2 h-auto bg-transparent">
            <TabsTrigger value="overview" className="justify-start">
              <Home className="w-4 h-4 mr-2" />
              Dashboard Overview
            </TabsTrigger>
            
            {/* Content Management Section */}
            <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Website
            </div>
            <TabsTrigger value="content" className="justify-start">
              <FileText className="w-4 h-4 mr-2" />
              Content Management
            </TabsTrigger>
            <TabsTrigger value="theme" className="justify-start">
              <Brush className="w-4 h-4 mr-2" />
              Theme Customizer
            </TabsTrigger>
            <TabsTrigger value="seo" className="justify-start">
              <Search className="w-4 h-4 mr-2" />
              SEO Management
            </TabsTrigger>
            <TabsTrigger value="images" className="justify-start">
              <Image className="w-4 h-4 mr-2" />
              Website Images
            </TabsTrigger>
            <TabsTrigger value="image-replacement" className="justify-start">
              <ImageIcon className="w-4 h-4 mr-2" />
              Replace Images
            </TabsTrigger>
            <TabsTrigger value="logo" className="justify-start">
              <Palette className="w-4 h-4 mr-2" />
              Logo Management
            </TabsTrigger>
            {isSuperAdmin && (
              <TabsTrigger value="fonts" className="justify-start">
                <Type className="w-4 h-4 mr-2" />
                Font Management
              </TabsTrigger>
            )}
            <TabsTrigger value="videos" className="justify-start">
              <Video className="w-4 h-4 mr-2" />
              Demo Videos
            </TabsTrigger>
            <TabsTrigger value="founder-videos" className="justify-start">
              <PlayCircle className="w-4 h-4 mr-2" />
              Founder Journey Videos
            </TabsTrigger>
            <TabsTrigger value="instagram" className="justify-start">
              <Instagram className="w-4 h-4 mr-2" />
              Instagram Posts
            </TabsTrigger>
            <TabsTrigger value="contact" className="justify-start">
              <Phone className="w-4 h-4 mr-2" />
              Contact Details
            </TabsTrigger>

            {/* Business Management Section */}
            <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-4">
              Business
            </div>
            <TabsTrigger value="products" className="justify-start">
              <Package className="w-4 h-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="leads" className="justify-start">
              <MessageSquare className="w-4 h-4 mr-2" />
              Leads & Queries
            </TabsTrigger>
            <TabsTrigger value="orders" className="justify-start">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="reports" className="justify-start">
              <BarChart3 className="w-4 h-4 mr-2" />
              Sales Reports
            </TabsTrigger>

            {/* System Management Section */}
            {isSuperAdmin && (
              <>
                <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-4">
                  System
                </div>
                <TabsTrigger value="users" className="justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Admins
                </TabsTrigger>
              </>
            )}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
};
