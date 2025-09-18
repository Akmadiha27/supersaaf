import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CreditCard, Loader2 } from "lucide-react";

interface RazorpayPaymentProps {
  amount: number;
  orderId: string;
  customerEmail: string;
  customerPhone: string;
  customerName: string;
  onSuccess: (transactionId: string) => void;
  onError: (error: string) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const RazorpayPayment = ({ 
  amount, 
  orderId, 
  customerEmail,
  customerPhone,
  customerName,
  onSuccess, 
  onError, 
  disabled = false 
}: RazorpayPaymentProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const initiatePayment = async () => {
    setIsProcessing(true);
    
    try {
      // Load Razorpay script
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        throw new Error('Failed to load Razorpay SDK');
      }

      // Create Razorpay order
      const { data, error } = await supabase.functions.invoke('razorpay-payment', {
        body: {
          amount: amount * 100, // Convert to paise
          orderId: orderId,
          customerEmail: customerEmail,
          customerPhone: customerPhone,
          customerName: customerName
        }
      });

      if (error) {
        throw error;
      }

      if (!data.success) {
        throw new Error(data.error || 'Failed to create Razorpay order');
      }

      // Initialize Razorpay checkout
      const options = {
        key: data.keyId,
        amount: data.order.amount,
        currency: data.order.currency,
        name: 'SuperSaaf',
        description: `Order #${orderId}`,
        order_id: data.order.id,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone
        },
        theme: {
          color: '#3B82F6'
        },
        handler: async function (response: any) {
          try {
            // Verify payment with backend
            const { data: verifyData, error: verifyError } = await supabase.functions.invoke('razorpay-verify', {
              body: {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                order_id: orderId
              }
            });

            if (verifyError || !verifyData?.success) {
              throw new Error(verifyData?.error || 'Payment verification failed');
            }

            toast({
              title: "Payment Successful!",
              description: "Your payment has been processed successfully.",
            });
            onSuccess(response.razorpay_payment_id);
          } catch (error) {
            console.error('Payment verification failed:', error);
            const errorMessage = error instanceof Error ? error.message : 'Payment verification failed';
            toast({
              title: "Payment Verification Failed",
              description: errorMessage,
              variant: "destructive",
            });
            onError(errorMessage);
          }
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', function (response: any) {
        const errorMessage = response.error.description || 'Payment failed';
        toast({
          title: "Payment Failed",
          description: errorMessage,
          variant: "destructive",
        });
        onError(errorMessage);
        setIsProcessing(false);
      });

      razorpay.open();

    } catch (error) {
      console.error('Payment initiation failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Payment failed to initiate';
      
      toast({
        title: "Payment Failed",
        description: errorMessage,
        variant: "destructive",
      });
      
      onError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Button
      variant="cta"
      size="lg"
      className="w-full"
      onClick={initiatePayment}
      disabled={disabled || isProcessing}
    >
      {isProcessing ? (
        <>
          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
          Processing Payment...
        </>
      ) : (
        <>
          <CreditCard className="h-5 w-5 mr-2" />
          Pay ₹{amount} with Razorpay
        </>
      )}
    </Button>
  );
};

export default RazorpayPayment;