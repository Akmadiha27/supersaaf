import React from 'react';
import { Button } from "./ui/button";
import { VideoModal } from "./ui/video-modal";
import { Play, Sparkles, Heart, Leaf } from "lucide-react";
import { useWebsiteImages } from "@/hooks/useWebsiteImages";
import { useFontLoader } from "@/hooks/useFontLoader";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Hero = () => {
  const { getImageUrl, loading } = useWebsiteImages();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Load fonts and ensure they're applied
  const { loadFonts } = useFontLoader();
  
  // Get any hero image from database (no specific name required)
  const heroImageUrl = getImageUrl('hero');

  console.log('[Hero] Hero image URL:', heroImageUrl, 'Loading:', loading);

  // Ensure fonts are loaded and applied on component mount and updates
  React.useEffect(() => {
    loadFonts();
    
    // Force font application after a short delay to ensure DOM is ready
    const timer = setTimeout(() => {
      loadFonts();
    }, 100);

    return () => clearTimeout(timer);
  }, [loadFonts]);

  // Listen for font changes and reapply
  React.useEffect(() => {
    const handleFontChange = () => {
      loadFonts();
    };

    window.addEventListener('fontChanged', handleFontChange);
    window.addEventListener('storage', handleFontChange);

    return () => {
      window.removeEventListener('fontChanged', handleFontChange);
      window.removeEventListener('storage', handleFontChange);
    };
  }, [loadFonts]);

  const handleShopNow = () => {
    // Add the main product to cart
    addToCart({
      id: 'supersaaf-regular-pack',
      name: 'SuperSaaf Floor Cleaning Sheets - Regular Pack',
      price: 249,
      image: heroImageUrl || '/placeholder.svg',
      variant: 'Regular Pack'
    });
    
    toast({
      title: "Added to cart!",
      description: "SuperSaaf Regular Pack has been added to your cart.",
    });
    
    // Redirect to checkout page
    navigate('/checkout');
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 hero-pattern">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-success-light text-success px-4 py-2 rounded-full text-sm font-medium font-body">
              <Sparkles className="h-4 w-4" />
              India's First Coconut-Based Floor Cleaning Sheets
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight font-heading">
                <span className="text-gradient">One Sheet.</span><br />
                <span className="text-foreground">One Bucket.</span><br />
                <span className="text-gradient">SuperSaaf.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg font-body leading-relaxed">
                Eco-friendly, pet-safe, kid-safe floor cleaning that dissolves in water. 
                No plastic bottles, no harsh chemicals, just clean homes.
              </p>
            </div>

            {/* USP Icons */}
            <div className="grid grid-cols-2 gap-4 py-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold font-subheading">Coconut-Based</p>
                  <p className="text-sm text-muted-foreground font-body">100% Natural</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold font-subheading">Pet & Kid Safe</p>
                  <p className="text-sm text-muted-foreground font-body">Family First</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" className="flex-1 sm:flex-none font-subheading font-semibold" onClick={handleShopNow}>
                Shop Now - ₹249
              </Button>
              <VideoModal>
                <Button variant="outline" size="xl" className="flex-1 sm:flex-none font-subheading font-medium">
                  <Play className="h-5 w-5 mr-2" />
                  Watch Demo
                </Button>
              </VideoModal>
            </div>

            {/* Social Proof */}
            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4 font-body">Trusted by 2500+ Happy Families</p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary font-subheading">7500+</div>
                  <div className="text-sm text-muted-foreground font-body">Sheets Sold</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary font-subheading">100+</div>
                  <div className="text-sm text-muted-foreground font-body">Earning Didis</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary font-subheading">4.8★</div>
                  <div className="text-sm text-muted-foreground font-body">Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {loading ? (
                <div className="w-full h-[600px] bg-muted rounded-2xl animate-pulse flex items-center justify-center">
                  <div className="text-muted-foreground font-body">Loading image...</div>
                </div>
              ) : heroImageUrl ? (
                <img
                  src={heroImageUrl}
                  alt="Clean Indian kitchen with woman mopping"
                  className="w-full h-[600px] object-cover rounded-2xl shadow-warm"
                  onLoad={() => console.log('[Hero] Image loaded successfully:', heroImageUrl)}
                />
              ) : (
                <div className="w-full h-[600px] bg-muted rounded-2xl flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <div className="text-lg font-medium mb-2 font-subheading">Hero Image</div>
                    <div className="text-sm font-body">Add image via Admin Dashboard</div>
                  </div>
                </div>
              )}
              
              {/* Floating Animation Elements */}
              <div className="absolute top-10 right-10 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold animate-bounce-gentle font-subheading">
                30 Sheets/Pack
              </div>
              
              <div className="absolute bottom-10 left-10 bg-background/90 backdrop-blur-sm px-4 py-3 rounded-xl shadow-soft animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium font-body">Dissolves in 5 seconds</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
