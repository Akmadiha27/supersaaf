import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[RAZORPAY-VERIFY] ${step}${detailsStr}`);
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Verification function started");

    const keySecret = Deno.env.get("RAZORPAY_KEY_SECRET");
    
    if (!keySecret) {
      throw new Error("Razorpay secret key not configured");
    }

    // Parse request body
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, order_id } = await req.json();
    
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !order_id) {
      throw new Error("Missing required verification parameters");
    }

    logStep("Verification parameters received", { razorpay_order_id, razorpay_payment_id, order_id });

    // Verify signature
    const crypto = await import("https://deno.land/std@0.200.0/node/crypto.ts");
    const expectedSignature = crypto.createHmac('sha256', keySecret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');

    const isSignatureValid = expectedSignature === razorpay_signature;
    
    logStep("Signature verification", { isValid: isSignatureValid });

    if (!isSignatureValid) {
      throw new Error("Invalid payment signature");
    }

    // Update transaction in database
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const { error: updateError } = await supabaseClient
      .from('razorpay_transactions')
      .update({
        razorpay_payment_id: razorpay_payment_id,
        status: 'completed'
      })
      .eq('razorpay_order_id', razorpay_order_id)
      .eq('order_id', order_id);

    if (updateError) {
      logStep("Database update error", updateError);
      throw updateError;
    }

    logStep("Payment verified and transaction updated successfully");

    return new Response(JSON.stringify({
      success: true,
      message: "Payment verified successfully"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("VERIFICATION ERROR", { message: errorMessage });
    
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMessage 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});