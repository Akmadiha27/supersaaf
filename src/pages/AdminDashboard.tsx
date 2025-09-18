
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthContext';
import { AdminSidebar } from '@/components/admin/dashboard/AdminSidebar';
import { AdminHeader } from '@/components/admin/dashboard/AdminHeader';
import { AdminLoadingState } from '@/components/admin/dashboard/AdminLoadingState';
import { DashboardOverview } from '@/components/admin/dashboard/DashboardOverview';
import { LeadManagement } from '@/components/admin/LeadManagement';
import { ProductManagement } from '@/components/admin/ProductManagement';
import { OrderManagement } from '@/components/admin/OrderManagement';
import ContentManagement from '@/components/admin/ContentManagement';
import { ImageManagement } from '@/components/admin/ImageManagement';
import { VideoManagement } from '@/components/admin/VideoManagement';
import { FounderVideoManagement } from '@/components/admin/FounderVideoManagement';
import { InstagramManagement } from '@/components/admin/InstagramManagement';
import { ThemeCustomizer } from '@/components/admin/ThemeCustomizer';
import { AdminUsers } from '@/components/admin/AdminUsers';
import { SalesReports } from '@/components/admin/SalesReports';
import { ContactManagement } from '@/components/admin/ContactManagement';
import { SEOManagement } from '@/components/admin/SEOManagement';
import { FontManagement } from '@/components/admin/FontManagement';
import { LogoManagement } from '@/components/admin/LogoManagement';
import { ScrollArea } from '@/components/ui/scroll-area';

const AdminDashboard = () => {
  const { user, profile, isAdmin, isSuperAdmin, loading, refreshProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);

  const userEmail = user?.email;

  console.log('[AdminDashboard] Render state:', {
    user: !!user,
    userEmail,
    profile: profile?.role || { _type: 'undefined', value: typeof profile },
    isAdmin,
    isSuperAdmin,
    loading
  });

  useEffect(() => {
    console.log('[AdminDashboard] Effect triggered - checking auth state');
    console.log('[AdminDashboard] Auth state:', { user: !!user, loading, isAdmin, isSuperAdmin });
  }, [user, loading, isAdmin, isSuperAdmin]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshProfile();
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) {
    console.log('[AdminDashboard] Showing loading state');
    return <AdminLoadingState loading={true} />;
  }

  if (!user) {
    console.log('[AdminDashboard] No user, redirecting...');
    window.location.href = '/login';
    return null;
  }

  if (!isAdmin && !isSuperAdmin) {
    console.log('[AdminDashboard] User is not admin, access denied');
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview />;
      case 'leads':
        return <LeadManagement />;
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'content':
        return <ContentManagement />;
      case 'images':
        return <ImageManagement />;
      case 'videos':
        return <VideoManagement />;
      case 'founder-videos':
        return <FounderVideoManagement />;
      case 'instagram':
        return <InstagramManagement />;
      case 'theme':
        return <ThemeCustomizer />;
      case 'users':
        return isSuperAdmin ? <AdminUsers /> : <div>Access Denied</div>;
      case 'reports':
        return <SalesReports />;
      case 'contact':
        return <ContactManagement />;
      case 'seo':
        return <SEOManagement />;
      case 'fonts':
        return <FontManagement />;
      case 'logo':
        return <LogoManagement />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        isSuperAdmin={isSuperAdmin}
      />
      <div className="flex-1 flex flex-col">
        <AdminHeader onRefresh={handleRefresh} refreshing={refreshing} />
        <ScrollArea className="flex-1 h-[calc(100vh-64px)]">
          <div className="h-full">
            {renderContent()}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default AdminDashboard;
