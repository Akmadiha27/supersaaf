
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Eye, CheckCircle, XCircle, RefreshCw, Phone, Mail } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/components/auth/AuthContext';

interface Lead {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  source: string;
  status: 'pending' | 'attended' | 'not_attended';
  created_at: string;
  attended_at?: string;
  attended_by?: string;
  updated_at: string;
}

export const LeadManagement = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();
  const { profile } = useAuth();

  const fetchLeads = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      console.log('Fetching leads...');
      
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching leads:', error);
        throw error;
      }
      
      console.log('Fetched leads:', data);
      setLeads((data as Lead[]) || []);
    } catch (error: any) {
      console.error('Failed to fetch leads:', error);
      toast({
        title: "Error",
        description: "Failed to fetch leads",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLeads();
    
    // Set up real-time subscription
    const subscription = supabase
      .channel('leads_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'leads' },
        (payload) => {
          console.log('Lead change detected:', payload);
          fetchLeads(false); // Refresh without showing loading
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchLeads(false);
  };

  const updateLeadStatus = async (leadId: string, status: 'attended' | 'not_attended') => {
    try {
      console.log('Updating lead status:', leadId, status);
      
      const updateData = { 
        status,
        attended_at: status === 'attended' ? new Date().toISOString() : null,
        attended_by: status === 'attended' ? profile?.id : null,
        updated_at: new Date().toISOString()
      };
      
      const { error } = await supabase
        .from('leads')
        .update(updateData)
        .eq('id', leadId);

      if (error) {
        console.error('Error updating lead status:', error);
        throw error;
      }

      toast({
        title: "Success",
        description: `Lead marked as ${status.replace('_', ' ')}`,
      });

      fetchLeads(false);
    } catch (error: any) {
      console.error('Failed to update lead status:', error);
      toast({
        title: "Error",
        description: "Failed to update lead status",
        variant: "destructive",
      });
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'attended':
        return 'default';
      case 'not_attended':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const viewLead = (lead: Lead) => {
    setSelectedLead(lead);
    setDialogOpen(true);
  };

  const callNumber = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  const emailLead = (email: string) => {
    window.open(`mailto:${email}`, '_self');
  };

  if (loading && leads.length === 0) {
    return (
      <div className="text-center p-8">
        <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
        <p>Loading leads...</p>
      </div>
    );
  }

  const stats = {
    total: leads.length,
    attended: leads.filter(lead => lead.status === 'attended').length,
    pending: leads.filter(lead => lead.status === 'pending').length,
    notAttended: leads.filter(lead => lead.status === 'not_attended').length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Lead Management</h2>
          <p className="text-muted-foreground">Manage queries from Lakhpati Didi page and other sources</p>
        </div>
        <Button onClick={handleRefresh} disabled={refreshing}>
          <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Attended</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats.attended}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {stats.pending}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Not Attended</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {stats.notAttended}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
          <CardDescription>Customer queries and inquiries</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 text-sm">
                      {lead.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-3 h-3" />
                          <span className="cursor-pointer text-blue-600 hover:underline" 
                                onClick={() => emailLead(lead.email!)}>
                            {lead.email}
                          </span>
                        </div>
                      )}
                      {lead.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3 h-3" />
                          <span className="cursor-pointer text-blue-600 hover:underline" 
                                onClick={() => callNumber(lead.phone!)}>
                            {lead.phone}
                          </span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{lead.source.replace('_', ' ')}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(lead.status)}>
                      {lead.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{new Date(lead.created_at).toLocaleDateString()}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(lead.created_at).toLocaleTimeString()}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => viewLead(lead)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      {lead.status === 'pending' && (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="text-green-600 hover:text-green-700"
                            onClick={() => updateLeadStatus(lead.id, 'attended')}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => updateLeadStatus(lead.id, 'not_attended')}
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {leads.length === 0 && (
            <div className="text-center p-8 text-muted-foreground">
              No leads found. Leads will appear here when customers submit queries.
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Lead Details</DialogTitle>
          </DialogHeader>
          {selectedLead && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold">Name</h4>
                  <p>{selectedLead.name}</p>
                </div>
                <div>
                  <h4 className="font-semibold">Source</h4>
                  <p>{selectedLead.source.replace('_', ' ')}</p>
                </div>
              </div>
              
              {(selectedLead.email || selectedLead.phone) && (
                <div className="grid grid-cols-2 gap-4">
                  {selectedLead.email && (
                    <div>
                      <h4 className="font-semibold">Email</h4>
                      <p className="cursor-pointer text-blue-600 hover:underline" 
                         onClick={() => emailLead(selectedLead.email!)}>
                        {selectedLead.email}
                      </p>
                    </div>
                  )}
                  {selectedLead.phone && (
                    <div>
                      <h4 className="font-semibold">Phone</h4>
                      <p className="cursor-pointer text-blue-600 hover:underline" 
                         onClick={() => callNumber(selectedLead.phone!)}>
                        {selectedLead.phone}
                      </p>
                    </div>
                  )}
                </div>
              )}
              
              {selectedLead.message && (
                <div>
                  <h4 className="font-semibold">Message</h4>
                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded">
                    {selectedLead.message}
                  </p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold">Date Submitted</h4>
                  <p>{new Date(selectedLead.created_at).toLocaleString()}</p>
                </div>
                {selectedLead.attended_at && (
                  <div>
                    <h4 className="font-semibold">Date Attended</h4>
                    <p>{new Date(selectedLead.attended_at).toLocaleString()}</p>
                  </div>
                )}
              </div>
              
              <div>
                <h4 className="font-semibold">Status</h4>
                <div className="flex items-center gap-4 mt-2">
                  <Badge variant={getStatusBadgeVariant(selectedLead.status)}>
                    {selectedLead.status.replace('_', ' ')}
                  </Badge>
                  {selectedLead.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button 
                        size="sm"
                        onClick={() => {
                          updateLeadStatus(selectedLead.id, 'attended');
                          setDialogOpen(false);
                        }}
                      >
                        Mark Attended
                      </Button>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          updateLeadStatus(selectedLead.id, 'not_attended');
                          setDialogOpen(false);
                        }}
                      >
                        Mark Not Attended
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
