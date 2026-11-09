# Supabase Setup Instructions

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Click "New Project"
4. Enter project name: `music-app`
5. Choose a database password (save it!)
6. Select a region (choose closest to your users)
7. Click "Create new project"
8. Wait for project to be created (1-2 minutes)

## Step 2: Get API Credentials

1. Go to your project dashboard
2. Click on "Settings" (gear icon)
3. Click on "API"
4. Copy these values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public** key (looks like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 3: Configure Environment Variables

Open `src/environments/environment.ts` and replace:

```typescript
export const environment = {
  production: false,
  supabase: {
    url: 'YOUR_SUPABASE_URL',           // Paste your Project URL here
    key: 'YOUR_SUPABASE_ANON_KEY'        // Paste your anon key here
  }
};
```

Example:
```typescript
export const environment = {
  production: false,
  supabase: {
    url: 'https://your-project-id.supabase.co',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  }
};
```

## Step 4: Run SQL Setup Script

1. Go to Supabase dashboard
2. Click on "SQL Editor" (icon that looks like `</>`)
3. Click "New Query"
4. Copy the contents of `supabase-setup.sql` file from your project
5. Paste it into the SQL Editor
6. Click "Run" (or press Ctrl+Enter)
7. Wait for execution to complete

This will create:
- `users` table
- `songs` table
- `favorites` table
- Row Level Security policies
- Sample song data
- Indexes for performance

## Step 5: Enable Email Confirmation (Optional)

By default, Supabase requires email confirmation. For testing, you can disable it:

1. Go to "Authentication" in Supabase dashboard
2. Click on "Providers"
3. Click on "Email"
4. Disable "Confirm email"
5. Save changes

## Step 6: Test the App

1. Run `npm start` in your project
2. Go to http://localhost:4200
3. Try to register with a new email
4. Check Supabase dashboard -> Authentication -> Users to see the new user
5. Try to login
6. Check profile page to see user data

## Database Tables Created:

### users table
- id (UUID) - Primary key, linked to auth.users
- username (TEXT) - User's display name
- created_at (TIMESTAMP) - When user was created
- updated_at (TIMESTAMP) - Last update time

### songs table
- id (SERIAL) - Auto-incrementing ID
- title (TEXT) - Song title
- artist (TEXT) - Artist name
- mood (TEXT) - Mood (Happy, Sad, Chill, Focus)
- instrument (TEXT) - Instrument (Piano, Guitar, Flute, Violin)
- duration (TEXT) - Song duration
- description (TEXT) - Song description
- image (TEXT) - Album art URL
- file_path (TEXT) - Audio file URL
- created_at (TIMESTAMP) - When song was added

### favorites table
- id (SERIAL) - Auto-incrementing ID
- user_id (UUID) - Reference to users table
- song_id (INTEGER) - Reference to songs table
- created_at (TIMESTAMP) - When favorited
- UNIQUE(user_id, song_id) - Prevent duplicate favorites

## Security Features:

- **Row Level Security (RLS)** enabled on all tables
- Users can only see their own data
- Public read access for songs (all authenticated users)
- Automatic user profile creation on signup

## Next Steps:

1. ✅ Replace credentials in environment.ts
2. ✅ Run SQL setup script
3. ✅ Test registration and login
4. ✅ Test profile page
5. ✅ (Later) Integrate favorites with Supabase
6. ✅ (Later) Move songs data to Supabase
7. ✅ (Later) Deploy to Vercel

## Troubleshooting:

**Error: "Invalid API key"**
- Check that you copied the correct anon key (not service_role key)
- Make sure you replaced both URL and key in environment.ts

**Error: "Table does not exist"**
- Make sure you ran the SQL setup script
- Check SQL Editor execution results for errors

**Error: "Row level security violation"**
- Make sure RLS policies were created in SQL script
- Check that user is authenticated

**Email confirmation required**
- Disable email confirmation in Supabase Auth settings for testing
- Or check your email for confirmation link
