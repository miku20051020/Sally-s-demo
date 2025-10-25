-- Supabase schema for the messages table

-- Create the messages table
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Allow anyone to insert messages
CREATE POLICY "Allow public inserts" ON messages
FOR INSERT TO PUBLIC WITH CHECK (true);

-- Allow authenticated users to read messages
CREATE POLICY "Allow reads for authenticated users" ON messages
FOR SELECT TO AUTHENTICATED USING (true);