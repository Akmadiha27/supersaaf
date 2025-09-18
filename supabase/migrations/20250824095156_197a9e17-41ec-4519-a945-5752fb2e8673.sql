-- Fix RLS policy for user_orders to allow guest orders
DROP POLICY IF EXISTS "Users can create orders" ON public.user_orders;

-- Create a new policy that properly allows guest orders
CREATE POLICY "Users can create orders" ON public.user_orders
FOR INSERT 
WITH CHECK (
  -- Allow authenticated users to create orders for themselves
  (auth.uid() IS NOT NULL AND auth.uid() = user_id) 
  OR 
  -- Allow guest orders where both auth.uid() and user_id are null
  (auth.uid() IS NULL AND user_id IS NULL)
);