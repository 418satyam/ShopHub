/*
  # Add Payment Method Column to Orders

  1. Changes
    - Add `payment_method` column to orders table to store payment type
    - Add `payment_details` column to store payment-specific information
    
  2. Description
    - Supports three payment methods: card, upi, and cash_on_delivery
    - Payment details stored as JSONB for flexibility
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'payment_method'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_method text DEFAULT 'cash_on_delivery';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'payment_details'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_details jsonb;
  END IF;
END $$;