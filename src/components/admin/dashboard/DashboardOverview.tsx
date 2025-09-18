
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Package, MessageSquare, ShoppingCart, TrendingUp, DollarSign } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalLeads: number;
  totalOrders: number;
  totalRevenue: number;
  pendingLeads: number;
  activeProducts: number;
  pendingOrders: number;
}

export const DashboardOverview = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalProducts: 0,
    totalLeads: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingLeads: 0,
    activeProducts: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      
      // Fetch all stats in parallel
      const [
        { data: profiles },
        { data: products },
        { data: leads },
        { data: orders },
        { data: revenue }
      ] = await Promise.all([
        supabase.from('profiles').select('id'),
        supabase.from('products').select('id, is_active'),
        supabase.from('leads').select('id, status'),
        supabase.from('orders').select('id, status'),
        supabase.from('orders').select('total_amount').neq('status', 'cancelled')
      ]);

      const totalRevenue = revenue?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;
      const activeProducts = products?.filter(p => p.is_active).length || 0;
      const pendingLeads = leads?.filter(l => l.status === 'pending').length || 0;
      const pendingOrders = orders?.filter(o => o.status === 'pending').length || 0;

      setStats({
        totalUsers: profiles?.length || 0,
        totalProducts: products?.length || 0,
        totalLeads: leads?.length || 0,
        totalOrders: orders?.length || 0,
        totalRevenue,
        pendingLeads,
        activeProducts,
        pendingOrders,
      });
    } catch (error: any) {
      console.error('Error fetching dashboard stats:', error);
      toast({
        title: "Error",
        description: "Failed to fetch dashboard statistics",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      description: "Registered users",
      color: "text-blue-600"
    },
    {
      title: "Active Products",
      value: `${stats.activeProducts}/${stats.totalProducts}`,
      icon: Package,
      description: "Products in catalog",
      color: "text-green-600"
    },
    {
      title: "Pending Leads",
      value: `${stats.pendingLeads}/${stats.totalLeads}`,
      icon: MessageSquare,
      description: "Leads requiring attention",
      color: "text-orange-600"
    },
    {
      title: "Pending Orders",
      value: `${stats.pendingOrders}/${stats.totalOrders}`,
      icon: ShoppingCart,
      description: "Orders to process",
      color: "text-purple-600"
    },
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: "All-time revenue",
      color: "text-green-700"
    },
    {
      title: "Growth",
      value: "+12%",
      icon: TrendingUp,
      description: "vs last month",
      color: "text-emerald-600"
    }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Dashboard Overview</h2>
        <p className="text-muted-foreground">Quick insights into your business performance</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
