'use client';

import { useState, useEffect } from 'react';
import { GoogleSignIn } from '@/components/google-signin';
import { MachinesDashboard } from '@/components/machines-dashboard';
import { createClient } from '@/lib/supabase-client';

export default function MachinesPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const supabase = createClient();
      const { data: { user: authUser } } = await supabase.auth.getUser();
      
      if (authUser) {
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('user_id', authUser.id)
          .single();
        
        setUser(userData);
      }
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = (userData: any) => {
    setUser(userData);
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        {user ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold">Machine Management</h1>
              <button
                onClick={handleSignOut}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Sign Out
              </button>
            </div>
            <MachinesDashboard />
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[60vh]">
            <GoogleSignIn onSignIn={handleSignIn} />
          </div>
        )}
      </div>
    </div>
  );
}