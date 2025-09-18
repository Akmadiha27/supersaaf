
import { Button } from "./ui/button";
import { ShoppingCart, Star, Shield, Leaf, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useWebsiteImages } from "@/hooks/useWebsiteImages";

const ProductShowcase = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { getImageUrl, loading } = useWebsiteImages();
  
  // Get any product showcase image from database
  const productImageUrl = getImageUrl('product_showcase');

  console.log('[ProductShowcase] Product image URL:', productImageUrl, 'Loading:', loading);

  const handleAddToCart = (variant: string, price: number) => {
    addToCart({
      id: `supersaaf-${variant.toLowerCase().replace(' ', '-')}`,
      name: `SuperSaaf Floor Cleaning Sheets - ${variant}`,
      price: price,
      image: productImageUrl || '/placeholder.svg',
      variant: variant
    });
    
    toast({
      title: "Added to cart!",
      description: `${variant} has been added to your cart.`,
    });
  };

  const handleBuyNow = (variant: string, price: number) => {
    handleAddToCart(variant, price);
    navigate('/checkout');
  };

  const handleShopNow = () => {
    // Add the main product to cart and redirect to checkout
    addToCart({
      id: 'supersaaf-regular-pack',
      name: 'SuperSaaf Floor Cleaning Sheets - Regular Pack',
      price: 249,
      image: productImageUrl || '/placeholder.svg',
      variant: 'Regular Pack'
    });
    
    toast({
      title: "Added to cart!",
      description: "SuperSaaf Regular Pack has been added to your cart.",
    });
    
    // Redirect to checkout page
    navigate('/checkout');
  };

  const features = [
    {
      icon: <Leaf className="h-5 w-5" />,
      title: "100% Coconut-Based",
      description: "Natural surfactants from coconut"
    },
    {
      icon: <Heart className="h-5 w-5" />,
      title: "Pet & Kid Safe",
      description: "No harsh chemicals or toxins"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "Plastic-Free",
      description: "Dissolves completely, zero waste"
    }
  ];

  return (
    <section id="shop" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4">
            Meet <span className="text-gradient">SuperSaaf</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Revolutionary floor cleaning sheets that dissolve in water, replacing bulky plastic bottles forever.
          </p>
          <div className="mt-8">
            <Button 
              variant="cta" 
              size="xl" 
              onClick={handleShopNow}
              className="animate-bounce-subtle"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Shop Now
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Product Image */}
          <div className="relative animate-fade-in-up">
            <div className="relative">
              {loading ? (
                <div className="w-full h-[500px] bg-muted rounded-2xl animate-pulse flex items-center justify-center">
                  <div className="text-muted-foreground">Loading image...</div>
                </div>
              ) : productImageUrl ? (
                <img
                  src={productImageUrl}
                  alt="SuperSaaf cleaning sheets dissolving in water"
                  className="w-full rounded-2xl shadow-warm"
                  onLoad={() => console.log('[ProductShowcase] Image loaded successfully:', productImageUrl)}
                />
              ) : (
                <div className="w-full h-[500px] bg-muted rounded-2xl flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <div className="text-lg font-medium mb-2">Product Image</div>
                    <div className="text-sm">Add image via Admin Dashboard</div>
                  </div>
                </div>
              )}
              
              {/* Product Features Overlay */}
              <div className="absolute top-6 left-6 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                MRP ₹249
              </div>
              
              <div className="absolute bottom-6 right-6 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-soft">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="ml-2 text-sm font-medium">4.8 (127 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div>
              <h3 className="text-3xl font-bold mb-4">SuperSaaf Floor Cleaning Sheets</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Pack of 30 sheets • Each sheet cleans 500 sq ft • Fresh coconut fragrance
              </p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl font-bold text-primary">₹249</div>
                <div className="text-lg text-muted-foreground line-through">₹299</div>
                <div className="bg-success-light text-success px-2 py-1 rounded text-sm font-semibold">
                  17% OFF
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
                <Button 
                variant="cta" 
                size="xl" 
                className="w-full"
                onClick={() => handleBuyNow("Regular Pack", 249)}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Buy Now - ₹249
              </Button>
              
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => handleAddToCart("Trial Pack", 60)}
                >
                  Trial Pack (₹60)
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => handleAddToCart("Bulk Order", 650)}
                >
                  Bulk Order (₹650)
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-border">
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Made in India
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-primary" />
                  Women-led Business
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-primary" />
                  Eco-certified
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
