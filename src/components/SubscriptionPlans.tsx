import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';

const SubscriptionPlans = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const plans = [
    {
      duration: '3 Packs',
      originalPrice: 747, // 3 × 249
      discountedPrice: 635, // 15% off
      savings: 112,
      perPack: 212,
      popular: false,
      features: [
        'Monthly pack delivery',
        'Free shipping',
        'Priority customer support',
        'Exclusive member content'
      ]
    },
    {
      duration: '6 Packs',
      originalPrice: 1494, // 6 × 249
      discountedPrice: 1270, // 15% off
      savings: 224,
      perPack: 212,
      popular: true,
      features: [
        'Monthly pack delivery',
        'Free shipping',
        'Priority customer support',
        'Exclusive member content',
        'Bonus surprise products'
      ]
    },
    {
      duration: '9 Packs',
      originalPrice: 2241, // 9 × 249
      discountedPrice: 1905, // 15% off
      savings: 336,
      perPack: 212,
      popular: false,
      features: [
        'Monthly pack delivery',
        'Free shipping',
        'Priority customer support',
        'Exclusive member content',
        'Bonus surprise products',
        'Extended warranty'
      ]
    }
  ];

  const handleSubscribe = (plan: typeof plans[0]) => {
    const subscriptionProduct = {
      id: `subscription-${plan.duration.toLowerCase().replace(' ', '-')}`,
      name: `${plan.duration} Subscription Plan`,
      price: plan.discountedPrice,
      image: '/placeholder.svg',
      variant: plan.duration
    };

    addToCart(subscriptionProduct);
    toast({
      title: "Added to Cart",
      description: `${plan.duration} subscription plan added to your cart.`,
    });
    navigate('/checkout');
  };

  return (
    <section className="py-16 bg-gradient-to-br from-background via-background/90 to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-heading mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Monthly Subscription Plans
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Choose your perfect subscription plan and save 15% on all packages. Get your products delivered monthly with exclusive benefits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl ${plan.popular ? 'border-primary scale-105' : 'hover:scale-105'}`}>
              {plan.popular && (
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-heading mb-2">{plan.duration}</CardTitle>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">
                    ₹{plan.discountedPrice.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground line-through">
                    ₹{plan.originalPrice.toLocaleString()}
                  </div>
                  <div className="text-sm font-medium text-green-600">
                    Save ₹{plan.savings.toLocaleString()} (15% off)
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ₹{plan.perPack}/pack
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm font-body">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={() => handleSubscribe(plan)}
                  className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Subscribe Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground font-body">
            All plans include free shipping and can be cancelled anytime. No hidden fees.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionPlans;