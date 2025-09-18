-- Fix RLS policy for user_orders to allow guest orders
DROP POLICY IF EXISTS "Users can create own orders" ON public.user_orders;

-- Create new policy that allows both authenticated users and guest orders
CREATE POLICY "Users can create orders" 
ON public.user_orders 
FOR INSERT 
WITH CHECK (
  -- Allow if user is authenticated and matches user_id
  (auth.uid() IS NOT NULL AND auth.uid() = user_id) 
  OR 
  -- Allow guest orders (user_id is null and no auth)
  (auth.uid() IS NULL AND user_id IS NULL)
);