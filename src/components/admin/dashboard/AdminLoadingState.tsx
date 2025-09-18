
import React from 'react';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminLoadingStateProps {
  loading: boolean;
  error?: boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
}

export const AdminLoadingState = ({ loading, error, onRefresh, refreshing }: AdminLoadingStateProps) => {
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-6 text-primary" />
          <h2 className="text-2xl font-semibold mb-4">Loading Admin Dashboard</h2>
          <p className="text-muted-foreground mb-2">Verifying your credentials...</p>
          <p className="text-sm text-muted-foreground">This may take a few moments</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-semibold mb-4">Profile Loading Error</h2>
          <p className="text-muted-foreground mb-6">
            We couldn't load your admin profile. Please try refreshing or contact support.
          </p>
          <div className="space-y-3">
            {onRefresh && (
              <Button onClick={onRefresh} variant="outline" disabled={refreshing}>
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh Profile
              </Button>
            )}
            <Button onClick={() => window.location.reload()} variant="default">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reload Page
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
