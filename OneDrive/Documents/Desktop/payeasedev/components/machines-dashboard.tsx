'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Copy, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase-client';

interface Machine {
  machine_id: string;
  api_key: string;
  machine_contract_address: string;
  created_at: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  wallet_address: string;
}

export function MachinesDashboard() {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    fetchUserAndMachines();
  }, []);

  const fetchUserAndMachines = async () => {
    try {
      const supabase = createClient();
      const { data: { user: authUser } } = await supabase.auth.getUser();
      
      if (authUser) {
        // Fetch user details
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('user_id', authUser.id)
          .single();
        
        setUser(userData);

        // Fetch machines
        const response = await fetch('/api/machines');
        const data = await response.json();
        setMachines(data.machines || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createMachine = async () => {
    setCreating(true);
    try {
      const response = await fetch('/api/machines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        await fetchUserAndMachines();
      }
    } catch (error) {
      console.error('Error creating machine:', error);
    } finally {
      setCreating(false);
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (loading) {
    return <div className="flex justify-center p-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* User Info */}
      {user && (
        <Card>
          <CardHeader>
            <CardTitle>User Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Wallet Address:</strong> {user.wallet_address}</p>
          </CardContent>
        </Card>
      )}

      {/* Machines Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Machines ({machines.length})</CardTitle>
          <Button onClick={createMachine} disabled={creating}>
            <Plus className="w-4 h-4 mr-2" />
            {creating ? 'Creating...' : 'Create Machine'}
          </Button>
        </CardHeader>
        <CardContent>
          {machines.length === 0 ? (
            <p className="text-muted-foreground">No machines created yet.</p>
          ) : (
            <div className="space-y-4">
              {machines.map((machine) => (
                <Card key={machine.machine_id} className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">
                        ID: {machine.machine_id.slice(0, 8)}...
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {new Date(machine.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <strong className="text-sm">API Key:</strong>
                        <code className="text-xs bg-muted px-2 py-1 rounded flex-1">
                          {machine.api_key.slice(0, 20)}...
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(machine.api_key, machine.machine_id)}
                        >
                          {copiedKey === machine.machine_id ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <strong className="text-sm">Contract:</strong>
                        <code className="text-xs bg-muted px-2 py-1 rounded flex-1">
                          {machine.machine_contract_address}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(machine.machine_contract_address, `${machine.machine_id}-contract`)}
                        >
                          {copiedKey === `${machine.machine_id}-contract` ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}