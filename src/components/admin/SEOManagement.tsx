
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Edit, Plus, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BlogManagement } from './BlogManagement';

interface SEOPage {
  id: string;
  page: string;
  title: string;
  description: string;
  keywords: string;
  status: 'optimized' | 'needs-work' | 'new';
}

export const SEOManagement = () => {
  const [pages, setPages] = useState<SEOPage[]>([
    {
      id: '1',
      page: 'Home',
      title: 'Professional Cleaning Services | SuperSaaf',
      description: 'Transform your space with SuperSaaf professional cleaning services. Reliable, efficient, and affordable cleaning solutions.',
      keywords: 'cleaning services, professional cleaning, house cleaning, SuperSaaf',
      status: 'optimized'
    },
    {
      id: '2',
      page: 'About',
      title: 'About SuperSaaf | Professional Cleaning Company',
      description: 'Learn about SuperSaaf professional cleaning company and our commitment to excellence.',
      keywords: 'about SuperSaaf, professional cleaners, cleaning company',
      status: 'needs-work'
    },
    {
      id: '3',
      page: 'Blog',
      title: 'Cleaning Tips & Industry News | SuperSaaf Blog',
      description: 'Stay updated with the latest cleaning tips, industry news, and expert advice from SuperSaaf.',
      keywords: 'cleaning tips, cleaning blog, industry news, SuperSaaf blog',
      status: 'optimized'
    }
  ]);

  const [editingPage, setEditingPage] = useState<SEOPage | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "SEO Updated",
      description: "Page SEO settings have been updated successfully",
    });
    setDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimized': return 'default';
      case 'needs-work': return 'destructive';
      case 'new': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">SEO Management</h2>
        <p className="text-muted-foreground">Optimize your website for search engines and manage blog content</p>
      </div>

      <Tabs defaultValue="pages" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pages">Page SEO</TabsTrigger>
          <TabsTrigger value="blog">Blog Management</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold">Page SEO Settings</h3>
              <p className="text-muted-foreground">Manage SEO settings for all your pages</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => setEditingPage(null)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Page
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>
                    {editingPage ? 'Edit SEO Settings' : 'Add New Page SEO'}
                  </DialogTitle>
                  <DialogDescription>
                    Configure SEO settings for better search engine visibility
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="page">Page Name</Label>
                    <Input
                      id="page"
                      placeholder="e.g., Home, About, Services"
                      defaultValue={editingPage?.page}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title">Meta Title</Label>
                    <Input
                      id="title"
                      placeholder="Page title for search engines"
                      defaultValue={editingPage?.title}
                    />
                    <p className="text-xs text-muted-foreground">
                      Recommended: 50-60 characters
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Meta Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of the page content"
                      rows={3}
                      defaultValue={editingPage?.description}
                    />
                    <p className="text-xs text-muted-foreground">
                      Recommended: 150-160 characters
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="keywords">Keywords</Label>
                    <Input
                      id="keywords"
                      placeholder="keyword1, keyword2, keyword3"
                      defaultValue={editingPage?.keywords}
                    />
                  </div>
                  <Button onClick={handleSave} className="w-full">
                    Save SEO Settings
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pages</CardTitle>
                <Search className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pages.length}</div>
                <p className="text-xs text-muted-foreground">SEO configured</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Optimized</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {pages.filter(p => p.status === 'optimized').length}
                </div>
                <p className="text-xs text-muted-foreground">Ready for search engines</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Need Work</CardTitle>
                <Edit className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {pages.filter(p => p.status === 'needs-work').length}
                </div>
                <p className="text-xs text-muted-foreground">Requires optimization</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Page SEO Settings</CardTitle>
              <CardDescription>Manage SEO settings for all your pages</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Page</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pages.map((page) => (
                    <TableRow key={page.id}>
                      <TableCell className="font-medium">{page.page}</TableCell>
                      <TableCell className="max-w-xs truncate">{page.title}</TableCell>
                      <TableCell className="max-w-xs truncate">{page.description}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(page.status)}>
                          {page.status.replace('-', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditingPage(page);
                            setDialogOpen(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blog" className="space-y-6">
          <BlogManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SEOManagement;
