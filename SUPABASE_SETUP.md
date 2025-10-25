# Supabase Setup Instructions

This document explains how to set up Supabase for the message collection feature on Sally's portfolio website.

## Step 1: Create a Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" and sign up for a free account
3. Create a new project

## Step 2: Get Your Project Credentials

After creating your project, you'll need two things:
1. Project URL (found in Project Settings > General)
2. Public API key (anon key) (found in Project Settings > API)

## Step 3: Create the Messages Table

In the Supabase SQL editor, run this SQL command to create the messages table:

```sql
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Step 4: Configure Row Level Security (Optional but Recommended)

To prevent unauthorized access to your messages, enable Row Level Security:

```sql
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
```

Then create a policy that allows anyone to insert messages but prevents reading them without authentication:

```sql
CREATE POLICY "Allow public inserts" ON messages
FOR INSERT TO PUBLIC WITH CHECK (true);

CREATE POLICY "Allow reads for authenticated users" ON messages
FOR SELECT TO AUTHENTICATED USING (true);
```

## Step 5: Update Your Website Configuration

In your website's JavaScript file (`script.js`), replace these placeholder values with your actual Supabase credentials:

```javascript
const supabaseUrl = 'YOUR_SUPABASE_URL';     // Replace with your Project URL
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your Public API key
```

## Testing

After completing these steps, you should be able to:
1. Visit your portfolio website
2. Scroll to the "Say Hello" section
3. Fill out the message form
4. Submit a message that gets stored in your Supabase database

## Viewing Messages

To view submitted messages:
1. Go to your Supabase dashboard
2. Navigate to Table Editor
3. Select the "messages" table
4. You'll see all submitted messages there

Note: For production use, you might want to set up authentication to securely view messages.