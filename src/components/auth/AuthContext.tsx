import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface Profile {
  id: string;
  user_id: string;
  email: string;
  role: 'superadmin' | 'admin' | 'user';
  first_name?: string;
  last_name?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const createDefaultProfile = async (user: User): Promise<Profile | null> => {
    try {
      console.log('[AuthContext] Creating default profile for user:', user.email);
      
      // Determine role based on email with proper typing
      const role: 'superadmin' | 'admin' | 'user' = user.email === 'superadmin@superadmin.com' ? 'superadmin' : 'user';
      
      const newProfileData = {
        user_id: user.id,
        email: user.email || '',
        role,
        first_name: user.user_metadata?.first_name || null,
        last_name: user.user_metadata?.last_name || null
      };

      const { data: newProfile, error } = await supabase
        .from('profiles')
        .insert(newProfileData)
        .select()
        .single();

      if (error) {
        console.error('[AuthContext] Error creating profile:', error);
        return null;
      }

      console.log('[AuthContext] Successfully created profile:', newProfile);
      return newProfile;
    } catch (error) {
      console.error('[AuthContext] Exception creating profile:', error);
      return null;
    }
  };

  const fetchProfile = async (userId: string, userEmail?: string): Promise<Profile | null> => {
    try {
      console.log(`[AuthContext] Fetching profile for user: ${userId} (${userEmail})`);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (error) {
        console.error('[AuthContext] Error fetching profile:', error);
        return null;
      }
      
      if (data) {
        console.log('[AuthContext] Found existing profile:', data);
        return data;
      }

      // Profile doesn't exist, create one
      console.log('[AuthContext] Profile not found, creating new one...');
      const { data: userData } = await supabase.auth.getUser();
      
      if (userData.user) {
        return await createDefaultProfile(userData.user);
      }
      
      return null;
    } catch (error) {
      console.error('[AuthContext] Exception in fetchProfile:', error);
      return null;
    }
  };

  const refreshProfile = async () => {
    if (user) {
      console.log('[AuthContext] Refreshing profile...');
      const profileData = await fetchProfile(user.id, user.email || undefined);
      setProfile(profileData);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        console.log('[AuthContext] Initializing authentication...');
        
        // Get current session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('[AuthContext] Error getting session:', error);
          if (isMounted) {
            setLoading(false);
          }
          return;
        }
        
        if (!isMounted) return;
        
        console.log('[AuthContext] Initial session:', !!session?.user, session?.user?.email);
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Fetch or create profile
          const profileData = await fetchProfile(session.user.id, session.user.email || undefined);
          if (isMounted) {
            setProfile(profileData);
          }
        } else {
          if (isMounted) {
            setProfile(null);
          }
        }
        
        if (isMounted) {
          setLoading(false);
        }
      } catch (error) {
        console.error('[AuthContext] Error in initAuth:', error);
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('[AuthContext] Auth state changed:', event, !!session?.user, session?.user?.email);
        
        if (!isMounted) return;
        
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Use setTimeout to avoid blocking the auth state change
          setTimeout(async () => {
            if (isMounted) {
              const profileData = await fetchProfile(session.user.id, session.user.email || undefined);
              if (isMounted) {
                setProfile(profileData);
                setLoading(false);
              }
            }
          }, 0);
        } else {
          if (isMounted) {
            setProfile(null);
            setLoading(false);
          }
        }
      }
    );

    // Initialize auth
    initAuth();

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      console.log('[AuthContext] Attempting sign in for:', email);
      setLoading(true);
      
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        console.error('[AuthContext] Sign in error:', error);
        setLoading(false);
        return { error };
      }
      
      console.log('[AuthContext] Sign in successful');
      // Don't set loading to false here, let the auth state change handle it
      return { error: null };
    } catch (error) {
      console.error('[AuthContext] Unexpected error in signIn:', error);
      setLoading(false);
      return { error };
    }
  };

  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    try {
      console.log('[AuthContext] Attempting sign up for:', email);
      setLoading(true);
      
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
          }
        }
      });
      
      if (error) {
        console.error('[AuthContext] Sign up error:', error);
        setLoading(false);
        return { error };
      }
      
      console.log('[AuthContext] Sign up successful');
      return { error: null };
    } catch (error) {
      console.error('[AuthContext] Unexpected error in signUp:', error);
      setLoading(false);
      return { error };
    }
  };

  const signOut = async () => {
    try {
      console.log('[AuthContext] Signing out user');
      await supabase.auth.signOut();
      setProfile(null);
      setUser(null);
      setSession(null);
      setLoading(false);
    } catch (error) {
      console.error('[AuthContext] Error signing out:', error);
      setLoading(false);
    }
  };

  const isAdmin = profile?.role === 'admin' || profile?.role === 'superadmin';
  const isSuperAdmin = profile?.role === 'superadmin';

  console.log('[AuthContext] Current auth state:', { 
    user: !!user, 
    userEmail: user?.email,
    profile: profile?.role, 
    loading, 
    isAdmin, 
    isSuperAdmin 
  });

  const value = {
    user,
    session,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    isAdmin,
    isSuperAdmin,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
