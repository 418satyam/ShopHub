/*
  # E-commerce Database Schema

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text, product name)
      - `description` (text, product description)
      - `price` (numeric, product price)
      - `image_url` (text, product image URL)
      - `category` (text, product category)
      - `stock` (integer, available stock)
      - `featured` (boolean, whether product is featured)
      - `created_at` (timestamp)
      
    - `orders`
      - `id` (uuid, primary key)
      - `customer_name` (text, customer's full name)
      - `customer_email` (text, customer's email)
      - `customer_phone` (text, customer's phone number)
      - `customer_address` (text, delivery address)
      - `customer_city` (text, city)
      - `customer_zipcode` (text, zipcode)
      - `items` (jsonb, array of order items with product details)
      - `total_amount` (numeric, total order amount)
      - `order_status` (text, order status: pending, processing, completed)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Products: Public read access for all users
    - Orders: Public insert access (for placing orders), no read access for security

  3. Initial Data
    - Seed products table with sample e-commerce products
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  image_url text NOT NULL,
  category text NOT NULL,
  stock integer DEFAULT 0,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  customer_city text NOT NULL,
  customer_zipcode text NOT NULL,
  items jsonb NOT NULL,
  total_amount numeric(10, 2) NOT NULL,
  order_status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create orders"
  ON orders
  FOR INSERT
  TO anon
  WITH CHECK (true);

INSERT INTO products (name, description, price, image_url, category, stock, featured) VALUES
  ('Premium Wireless Headphones', 'High-quality noise-cancelling headphones with 30-hour battery life', 299.99, 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800', 'Electronics', 50, true),
  ('Smart Watch Pro', 'Advanced fitness tracking with heart rate monitor and GPS', 399.99, 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800', 'Electronics', 35, true),
  ('Leather Backpack', 'Premium leather backpack with laptop compartment', 149.99, 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800', 'Accessories', 60, false),
  ('Running Shoes', 'Lightweight running shoes with excellent cushioning', 129.99, 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', 'Fashion', 80, true),
  ('Vintage Sunglasses', 'Classic style sunglasses with UV protection', 89.99, 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800', 'Accessories', 100, false),
  ('Portable Speaker', 'Waterproof Bluetooth speaker with 360-degree sound', 79.99, 'https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg?auto=compress&cs=tinysrgb&w=800', 'Electronics', 45, false),
  ('Designer Wallet', 'Genuine leather wallet with RFID protection', 69.99, 'https://images.pexels.com/photos/1447424/pexels-photo-1447424.jpeg?auto=compress&cs=tinysrgb&w=800', 'Accessories', 70, false),
  ('Yoga Mat Pro', 'Extra thick non-slip yoga mat with carrying strap', 49.99, 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=800', 'Sports', 90, false),
  ('Coffee Maker Deluxe', 'Programmable coffee maker with thermal carafe', 159.99, 'https://images.pexels.com/photos/6347888/pexels-photo-6347888.jpeg?auto=compress&cs=tinysrgb&w=800', 'Home', 40, true),
  ('Desk Lamp LED', 'Adjustable LED desk lamp with USB charging port', 44.99, 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800', 'Home', 65, false),
  ('Gaming Mouse', 'High-precision gaming mouse with RGB lighting', 59.99, 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800', 'Electronics', 55, false),
  ('Canvas Tote Bag', 'Eco-friendly canvas tote bag with multiple pockets', 29.99, 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800', 'Accessories', 120, false)
ON CONFLICT DO NOTHING;