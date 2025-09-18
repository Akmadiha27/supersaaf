import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ContactDetail {
  id: string;
  type: string;
  label: string;
  value: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export const ContactManagement = () => {
  const [contacts, setContacts] = useState<ContactDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactDetail | null>(null);
  const [formData, setFormData] = useState({
    type: '',
    label: '',
    value: '',
    display_order: '0'
  });
  const { toast } = useToast();

  const contactTypes = [
    'email',
    'phone',
    'address',
    'social',
    'website',
    'fax'
  ];

  const fetchContacts = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_details')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setContacts((data as ContactDetail[]) || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch contact details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const contactData = {
        type: formData.type,
        label: formData.label,
        value: formData.value,
        display_order: parseInt(formData.display_order) || 0,
      };

      if (editingContact) {
        const { error } = await supabase
          .from('contact_details')
          .update(contactData)
          .eq('id', editingContact.id);
        
        if (error) throw error;
        toast({ title: "Success", description: "Contact detail updated successfully" });
      } else {
        const { error } = await supabase
          .from('contact_details')
          .insert([contactData]);
        
        if (error) throw error;
        toast({ title: "Success", description: "Contact detail added successfully" });
      }

      setDialogOpen(false);
      setEditingContact(null);
      setFormData({
        type: '',
        label: '',
        value: '',
        display_order: '0'
      });
      fetchContacts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save contact detail",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleContactStatus = async (contactId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('contact_details')
        .update({ is_active: !currentStatus })
        .eq('id', contactId);

      if (error) throw error;
      toast({ title: "Success", description: "Contact status updated" });
      fetchContacts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update contact status",
        variant: "destructive",
      });
    }
  };

  const deleteContact = async (contactId: string) => {
    if (!window.confirm('Are you sure you want to delete this contact detail?')) return;

    try {
      const { error } = await supabase
        .from('contact_details')
        .delete()
        .eq('id', contactId);

      if (error) throw error;
      toast({ title: "Success", description: "Contact detail deleted successfully" });
      fetchContacts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete contact detail",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (contact: ContactDetail) => {
    setEditingContact(contact);
    setFormData({
      type: contact.type,
      label: contact.label,
      value: contact.value,
      display_order: contact.display_order.toString()
    });
    setDialogOpen(true);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return '📧';
      case 'phone':
        return '📞';
      case 'address':
        return '📍';
      case 'social':
        return '🌐';
      case 'website':
        return '🖥️';
      case 'fax':
        return '📠';
      default:
        return '📝';
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Contact Details Management</h2>
          <p className="text-muted-foreground">Manage contact information displayed on the website</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingContact(null);
              setFormData({
                type: '',
                label: '',
                value: '',
                display_order: '0'
              });
            }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Contact Detail
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingContact ? 'Edit Contact Detail' : 'Add New Contact Detail'}</DialogTitle>
              <DialogDescription>
                Add or update contact information for the website
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Contact Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select contact type" />
                  </SelectTrigger>
                  <SelectContent>
                    {contactTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {getTypeIcon(type)} {type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="label">Label</Label>
                <Input
                  id="label"
                  value={formData.label}
                  onChange={(e) => setFormData({...formData, label: e.target.value})}
                  placeholder="e.g., Main Office, Customer Support"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Value</Label>
                <Input
                  id="value"
                  value={formData.value}
                  onChange={(e) => setFormData({...formData, value: e.target.value})}
                  placeholder="Contact information"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="display_order">Display Order</Label>
                <Input
                  id="display_order"
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({...formData, display_order: e.target.value})}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Saving...' : editingContact ? 'Update Contact' : 'Add Contact'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact Details</CardTitle>
          <CardDescription>All contact information displayed on the website</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Label</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{getTypeIcon(contact.type)}</span>
                      <Badge variant="outline">
                        {contact.type}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{contact.label}</TableCell>
                  <TableCell className="max-w-xs truncate">{contact.value}</TableCell>
                  <TableCell>
                    <Badge variant={contact.is_active ? 'default' : 'secondary'}>
                      {contact.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>{contact.display_order}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(contact)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => toggleContactStatus(contact.id, contact.is_active)}
                      >
                        {contact.is_active ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => deleteContact(contact.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};