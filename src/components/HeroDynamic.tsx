import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useSlideshow } from '@/hooks/useSlideshow';
import { useFontLoader } from '@/hooks/useFontLoader';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export const HeroDynamic = () => {
  const { slides, currentSlide, loading, goToSlide, nextSlide, prevSlide } = useSlideshow();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Load fonts
  const { loadFonts } = useFontLoader();
  
  React.useEffect(() => {
    loadFonts();
  }, [loadFonts]);

  const handleShopNow = () => {
    // Add the main product to cart
    addToCart({
      id: 'supersaaf-regular-pack',
      name: 'SuperSaaf Floor Cleaning Sheets - Regular Pack',
      price: 249,
      image: '/placeholder.svg',
      variant: 'Regular Pack'
    });
    
    toast({
      title: "Added to cart!",
      description: "SuperSaaf Regular Pack has been added to your cart.",
    });
    
    // Redirect to checkout page
    navigate('/checkout');
  };

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 text-white">
          <div className="text-lg font-body">Loading slideshow...</div>
        </div>
      </section>
    );
  }

  if (!slides.length) {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading">
            Pure, Natural, Effective
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 font-body leading-relaxed">
            Discover the power of nature with our eco-friendly cleaning solutions
          </p>
          <div className="flex justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 font-subheading font-semibold" onClick={handleShopNow}>
              Shop Now
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const currentSlideData = slides[currentSlide];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {slide.image_url ? (
              <img 
                src={slide.image_url}
                alt={slide.title} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 text-white">
        <div className="transition-all duration-700 ease-in-out">
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading leading-tight">
            {currentSlideData.title}
          </h1>
          
          {currentSlideData.description && (
            <p className="text-xl md:text-2xl mb-8 text-gray-200 font-body leading-relaxed max-w-3xl mx-auto">
              {currentSlideData.description}
            </p>
          )}
          
          <div className="flex justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 font-subheading font-semibold"
              onClick={handleShopNow}
            >
              Shop Now - ₹249
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      {slides.length > 1 && (
        <>
          {/* Arrow Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};
