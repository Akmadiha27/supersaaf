-- Fix RLS policy for user_orders to allow guest orders
DROP POLICY IF EXISTS "Users can create orders" ON public.user_orders;

-- Create a policy that allows guest orders (user_id can be null)
CREATE POLICY "Allow guest and user orders" ON public.user_orders
FOR INSERT 
WITH CHECK (
  -- Allow authenticated users to create orders for themselves
  (auth.uid() IS NOT NULL AND auth.uid() = user_id) 
  OR 
  -- Allow guest orders where user_id is null (regardless of auth state)
  user_id IS NULL
);

-- Also update the column to be nullable if it isn't already
ALTER TABLE public.user_orders ALTER COLUMN user_id DROP NOT NULL;