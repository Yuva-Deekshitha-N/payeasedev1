# Machine Management Backend

A secure backend system for managing machines with Google OAuth authentication, built with Next.js and Supabase.

## Features

- **Google OAuth Authentication**: Secure login via Google accounts
- **User Management**: Automatic user creation with mock wallet addresses
- **Machine Management**: Create and manage machines with unique API keys
- **Mock Smart Contracts**: Each machine gets a mock contract address
- **Secure API**: Protected endpoints with user-specific data access

## Database Schema

### Users Table
- `user_id` (UUID, Primary Key)
- `email` (String, Unique)
- `name` (String)
- `private_key` (String, Mock)
- `wallet_address` (String, Mock)
- `created_at` (Timestamp)

### Machines Table
- `machine_id` (UUID, Primary Key)
- `api_key` (String, Unique, Auto-generated)
- `owner_id` (UUID, Foreign Key → users.user_id)
- `machine_contract_address` (String, Mock)
- `created_at` (Timestamp)

## Setup Instructions

1. **Database Setup**
   ```sql
   -- Run the SQL in database/schema.sql in your Supabase SQL editor
   ```

2. **Environment Variables**
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: Your Google OAuth client ID

3. **Google OAuth Setup**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add your domain to authorized origins

4. **Run the Application**
   ```bash
   npm run dev
   ```

5. **Access the Machine Management**
   - Navigate to `/machines`
   - Sign in with Google
   - Create and manage your machines

## API Endpoints

### Authentication
- `POST /api/auth/google` - Google OAuth login

### Machines
- `GET /api/machines` - List user's machines
- `POST /api/machines` - Create new machine

## Security Features

- Row Level Security (RLS) policies
- User-specific data access
- Secure API key generation
- Protected API endpoints

## Usage

1. **Sign In**: Use Google OAuth to authenticate
2. **View Profile**: See your user info and wallet address
3. **Create Machines**: Click "Create Machine" to generate new machines
4. **Manage API Keys**: Copy API keys and contract addresses
5. **Dashboard**: View all your machines in one place

## Mock Data

Currently generates mock data for:
- Private keys (64-character hex strings)
- Wallet addresses (42-character hex strings starting with 0x)
- Smart contract addresses (42-character hex strings starting with 0x)

## Future Enhancements

- Real blockchain integration (Algorand/Ethereum)
- Smart contract deployment
- Machine status monitoring
- API usage analytics
- Machine deletion functionality