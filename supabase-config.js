const SUPABASE_URL = 'https://bzgclaefqubtxrkqsayp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ6Z2NsYWVmcXVidHhya3FzYXlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczOTk0MDgsImV4cCI6MjA5Mjk3NTQwOH0.6mksA05b3ERAQ5IrNSuSH9T-tDXsZW-hTAdryAa9cOQ';

const { createClient } = window.supabase;
const supabaseClient= createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const RAZORPAY_KEY_ID = 'rzp_test_SjPI1Gxy3oe9gF';
const STORE_NAME = 'Pottery Hub';

/*
-- Run this SQL in Supabase SQL Editor to set up the database:

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create products table
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL, -- in paise (e.g., 1000 = ₹10)
  image TEXT,
  category TEXT,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  status TEXT DEFAULT 'pending',
  items JSONB, -- array of cart items
  subtotal INTEGER,
  delivery_charge INTEGER DEFAULT 0,
  total INTEGER NOT NULL, -- in paise
  customer_name TEXT,
  customer_email TEXT,
  customer_phone TEXT,
  delivery_address TEXT,
  city TEXT,
  pin_code TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample products
INSERT INTO products (name, description, price, image, category) VALUES
('Clay Pot', 'Handcrafted clay pot for plants', 500, 'images/clay-pot.jpg', 'pots'),
('Ceramic Mug', 'Beautiful ceramic mug', 300, 'images/ceramic-mug.jpg', 'mugs'),
('Terracotta Vase', 'Traditional terracotta vase', 800, 'images/terracotta-vase.jpg', 'vases');

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);
CREATE POLICY "Orders are viewable by owner" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Orders can be inserted by authenticated users" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id OR auth.uid() IS NULL);
CREATE POLICY "Profiles are viewable by owner" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Profiles can be updated by owner" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Profiles can be inserted by owner" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
*/
