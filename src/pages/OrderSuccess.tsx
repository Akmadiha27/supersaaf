import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Home, ShoppingBag, Package } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order');
  const transactionId = searchParams.get('transaction');
  const amount = searchParams.get('amount');

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <CheckCircle className="h-20 w-20 text-success mx-auto mb-6" />
            <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
            {orderNumber && (
              <div className="bg-accent rounded-lg p-4 mb-6 space-y-2">
                <p className="text-lg font-semibold">Order Number: <span className="text-primary">{orderNumber}</span></p>
                {amount && (
                  <p className="text-base">Total Amount: <span className="text-primary font-semibold">₹{amount}</span></p>
                )}
                {transactionId && (
                  <p className="text-sm text-muted-foreground">Transaction ID: {transactionId}</p>
                )}
              </div>
            )}
            <p className="text-xl text-muted-foreground">
              Thank you for your purchase. Your order has been confirmed and will be processed shortly.
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-left">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mt-1">
                  1
                </div>
                <div>
                  <h3 className="font-semibold">Order Confirmation</h3>
                  <p className="text-muted-foreground text-sm">
                    You'll receive an email confirmation with your order details within a few minutes.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mt-1">
                  2
                </div>
                <div>
                  <h3 className="font-semibold">Processing</h3>
                  <p className="text-muted-foreground text-sm">
                    Your order will be processed and packaged within 1-2 business days.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mt-1">
                  3
                </div>
                <div>
                  <h3 className="font-semibold">Shipping</h3>
                  <p className="text-muted-foreground text-sm">
                    Once shipped, you'll receive tracking information to monitor your delivery.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mt-1">
                  4
                </div>
                <div>
                  <h3 className="font-semibold">Delivery</h3>
                  <p className="text-muted-foreground text-sm">
                    Your SuperSaaf cleaning sheets will be delivered within 3-5 business days.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="cta" 
              size="lg"
              onClick={() => navigate('/')}
            >
              <Home className="h-5 w-5 mr-2" />
              Back to Home
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/orders')}
            >
              <Package className="h-5 w-5 mr-2" />
              View My Orders
            </Button>
          </div>

          <div className="mt-8 p-4 bg-accent rounded-lg">
            <p className="text-sm text-muted-foreground">
              Questions about your order? Contact us at{" "}
              <a href="mailto:support@supersaaf.com" className="text-primary hover:underline">
                support@supersaaf.com
              </a>{" "}
              or call{" "}
              <a href="tel:+911234567890" className="text-primary hover:underline">
                +91 12345 67890
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;