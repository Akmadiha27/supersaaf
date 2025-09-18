
-- Create a table to store payment transactions
CREATE TABLE IF NOT EXISTS public.phonepe_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  order_id TEXT NOT NULL,
  merchant_transaction_id TEXT UNIQUE NOT NULL,
  amount INTEGER NOT NULL, -- amount in paise
  status TEXT DEFAULT 'PENDING',
  phonepe_transaction_id TEXT,
  payment_method TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.phonepe_transactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own transactions" 
  ON public.phonepe_transactions 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own transactions" 
  ON public.phonepe_transactions 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service role can update transactions" 
  ON public.phonepe_transactions 
  FOR UPDATE 
  USING (true);
