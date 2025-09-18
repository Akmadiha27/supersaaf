
import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/components/auth/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import RazorpayPayment from "@/components/RazorpayPayment";

interface BillingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

const Billing = () => {
  const { state, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    notes: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCreated, setOrderCreated] = useState(false);
  const [currentOrderNumber, setCurrentOrderNumber] = useState<string | null>(null);
  

  // Check for payment success from query params
  const paymentStatus = searchParams.get('payment');
  
  useEffect(() => {
    if (paymentStatus === 'success') {
      const orderId = searchParams.get('order');
      if (orderId) {
        clearCart();
        navigate(`/order-success?order=${orderId}&payment=success`);
      }
    } else if (paymentStatus === 'failed') {
      toast({
        title: "Payment Failed",
        description: "Your payment was not successful. Please try again.",
        variant: "destructive",
      });
    }
  }, [paymentStatus, searchParams, navigate, toast, clearCart]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBillingInfo(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
    return required.every(field => billingInfo[field as keyof BillingInfo].trim() !== '');
  };

  const createOrder = async () => {
    if (!isFormValid()) {
      toast({
        title: "Please fill all required fields",
        description: "All fields marked with * are required.",
        variant: "destructive",
      });
      return null;
    }

    if (state.items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before proceeding.",
        variant: "destructive",
      });
      navigate('/cart');
      return null;
    }

    setIsProcessing(true);

    try {
      // Generate order number
      const { data: orderNumber } = await supabase.rpc('generate_order_number');
      
      // Create order in database (works for both authenticated and guest users)
      const { data: order, error: orderError } = await supabase
        .from('user_orders')
        .insert({
          user_id: user?.id || null, // Allow null for guest orders
          order_number: orderNumber,
          customer_name: `${billingInfo.firstName} ${billingInfo.lastName}`,
          customer_email: billingInfo.email,
          customer_phone: billingInfo.phone,
          customer_address: `${billingInfo.address}, ${billingInfo.city}, ${billingInfo.state} - ${billingInfo.pincode}`,
          total_amount: state.total,
          status: 'pending',
          items: JSON.stringify(state.items),
          notes: billingInfo.notes,
        })
        .select()
        .single();

      if (orderError) throw orderError;
      
      setOrderCreated(true);
      setCurrentOrderNumber(orderNumber);
      
      toast({
        title: "Order created successfully!",
        description: `Your order ${orderNumber} has been created. Proceed with payment.`,
      });
      
      return orderNumber;
    } catch (error) {
      console.error('Order creation error:', error);
      toast({
        title: "Order creation failed",
        description: "There was an error creating your order. Please try again.",
        variant: "destructive",
      });
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentSuccess = (transactionId: string) => {
    toast({
      title: "Payment Successful!",
      description: "Your payment has been processed successfully.",
    });
    
    // Clear cart and redirect to success page
    clearCart();
    navigate(`/order-success?order=${currentOrderNumber}&payment=success&transaction=${transactionId}`);
  };

  const handlePaymentError = (error: string) => {
    toast({
      title: "Payment Failed",
      description: error,
      variant: "destructive",
    });
  };

  const handlePayNow = async () => {
    if (!orderCreated) {
      const orderNumber = await createOrder();
      if (!orderNumber) return;
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-4">No items in cart</h1>
            <p className="text-muted-foreground mb-8">
              Please add items to your cart before proceeding to billing.
            </p>
            <Button onClick={() => navigate('/')} variant="cta" size="lg">
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/cart')}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-4xl font-bold">Billing Information</h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Billing Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Shipping & Billing Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={billingInfo.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={billingInfo.lastName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={billingInfo.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={billingInfo.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Address *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        value={billingInfo.address}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={billingInfo.city}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          name="state"
                          value={billingInfo.state}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input
                          id="pincode"
                          name="pincode"
                          value={billingInfo.pincode}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="notes">Order Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={billingInfo.notes}
                        onChange={handleInputChange}
                        placeholder="Any special instructions for your order..."
                      />
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {state.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.name} × {item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{state.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-success">Free</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>₹{state.total}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {!orderCreated ? (
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full"
                        onClick={handlePayNow}
                        disabled={!isFormValid() || isProcessing}
                      >
                        {isProcessing ? "Creating Order..." : "Create Order & Pay"}
                      </Button>
                    ) : (
                      <RazorpayPayment
                        amount={state.total}
                        orderId={currentOrderNumber!}
                        customerEmail={billingInfo.email}
                        customerPhone={billingInfo.phone}
                        customerName={`${billingInfo.firstName} ${billingInfo.lastName}`}
                        onSuccess={handlePaymentSuccess}
                        onError={handlePaymentError}
                        disabled={!isFormValid()}
                      />
                    )}
                  </div>
                  
                  <p className="text-xs text-muted-foreground text-center">
                    By clicking "Pay", you agree to our terms and conditions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
