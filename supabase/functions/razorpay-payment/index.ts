import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[RAZORPAY-PAYMENT] ${step}${detailsStr}`);
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Function started");

    const keyId = Deno.env.get("RAZORPAY_KEY_ID");
    const keySecret = Deno.env.get("RAZORPAY_KEY_SECRET");
    
    if (!keyId || !keySecret) {
      throw new Error("Razorpay credentials not configured");
    }

    logStep("Razorpay credentials verified");

    // Parse request body
    const { amount, orderId, customerEmail, customerPhone, customerName } = await req.json();
    
    if (!amount || !orderId || !customerEmail) {
      throw new Error("Missing required parameters");
    }

    logStep("Request parameters validated", { amount, orderId, customerEmail });

    // Create Razorpay order
    const orderData = {
      amount: amount, // Amount in paise
      currency: "INR",
      receipt: orderId,
      notes: {
        order_id: orderId,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        customer_name: customerName
      }
    };

    const auth = btoa(`${keyId}:${keySecret}`);
    
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      const errorData = await response.text();
      logStep("Razorpay API error", { status: response.status, error: errorData });
      throw new Error(`Razorpay API error: ${response.status} - ${errorData}`);
    }

    const order = await response.json();
    logStep("Razorpay order created", { orderId: order.id, amount: order.amount });

    // Store transaction record in Supabase
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const { error: insertError } = await supabaseClient
      .from('razorpay_transactions')
      .insert({
        razorpay_order_id: order.id,
        order_id: orderId,
        amount: amount,
        status: 'created',
        customer_email: customerEmail,
        customer_phone: customerPhone,
        customer_name: customerName
      });

    if (insertError) {
      logStep("Database insert error", insertError);
    } else {
      logStep("Transaction record created");
    }

    return new Response(JSON.stringify({
      success: true,
      order: order,
      keyId: keyId
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMessage 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});