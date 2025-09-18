-- Create razorpay_transactions table to track Razorpay payments
CREATE TABLE public.razorpay_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  razorpay_order_id TEXT NOT NULL,
  razorpay_payment_id TEXT,
  order_id TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'created',
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  customer_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.razorpay_transactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Service role can manage razorpay transactions" 
ON public.razorpay_transactions 
FOR ALL 
USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_razorpay_transactions_updated_at
BEFORE UPDATE ON public.razorpay_transactions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();