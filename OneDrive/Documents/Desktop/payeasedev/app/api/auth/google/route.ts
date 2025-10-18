import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { generateMockPrivateKey, generateMockWalletAddress } from '@/lib/crypto-utils';

export async function POST(request: NextRequest) {
  try {
    const { credential } = await request.json();
    
    if (!credential) {
      return NextResponse.json({ error: 'No credential provided' }, { status: 400 });
    }

    // Decode Google JWT token (in production, verify signature)
    const payload = JSON.parse(atob(credential.split('.')[1]));
    const { email, name, sub: googleId } = payload;

    const supabase = createServerSupabaseClient();

    // Check if user exists
    let { data: user, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      return NextResponse.json({ error: 'Database error' }, { status: 500 });
    }

    // Create user if doesn't exist
    if (!user) {
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert({
          email,
          name,
          private_key: generateMockPrivateKey(),
          wallet_address: generateMockWalletAddress()
        })
        .select()
        .single();

      if (insertError) {
        return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
      }

      user = newUser;
    }

    return NextResponse.json({ 
      user: {
        id: user.user_id,
        email: user.email,
        name: user.name,
        wallet_address: user.wallet_address
      }
    });

  } catch (error) {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}