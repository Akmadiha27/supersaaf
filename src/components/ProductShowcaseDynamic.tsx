
import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './auth/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { toast } from 'sonner';
import { Tables } from '@/integrations/supabase/types';
import { useNavigate } from 'react-router-dom';

type Product = Tables<'products'> & {
  is_featured?: boolean;
  original_price?: number;
  rating?: number;
};

export const ProductShowcaseDynamic = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { addToFavorites, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const { data: products, isLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      // Since is_featured doesn't exist in the schema, we'll get all active products
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .gt('stock_quantity', 0)
        .order('created_at', { ascending: false })
        .limit(6);

      if (error) throw error;
      return data as Product[];
    }
  });

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image_url || '/placeholder.svg',
    });
    toast.success('Added to cart!');
  };

  const handleToggleFavorite = (product: Product) => {
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    if (isFavorite(product.id)) {
      // Would need removeFromFavorites if we want to toggle
      toast.success('Already in favorites!');
    } else {
      addToFavorites({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image_url || '/placeholder.svg'
      });
      toast.success('Added to favorites!');
    }
  };

  if (isLoading) {
    return (
      <section id="product-showcase" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg shadow-lg overflow-hidden animate-pulse">
                <div className="w-full h-64 bg-muted"></div>
                <div className="p-6">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded mb-4"></div>
                  <div className="h-8 bg-muted rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="product-showcase" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            Discover our most popular eco-friendly cleaning solutions
          </p>
        </div>

        {products && products.length > 0 ? (
          products.length === 1 ? (
            // Single product - showcase prominently with fuller appearance
            <div className="max-w-6xl mx-auto">
              <div className="bg-card rounded-2xl shadow-xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Product Image */}
                  <div className="relative group">
                    <img
                      src={products[0].image_url || '/placeholder.svg'}
                      alt={products[0].name}
                      className="w-full h-96 md:h-[600px] object-contain bg-gray-50 p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() => handleToggleFavorite(products[0])}
                      className="absolute top-4 right-4 p-3 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg"
                    >
                      <Heart className={`w-5 h-5 ${isFavorite(products[0].id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                    {products[0].original_price && products[0].original_price > products[0].price && (
                      <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-2 rounded-lg text-sm font-bold shadow-lg">
                        Save {Math.round(((products[0].original_price - products[0].price) / products[0].original_price) * 100)}%
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="p-8 md:p-16 flex flex-col justify-center min-h-[600px]">
                    <div className="mb-8">
                      <h3 className="text-4xl md:text-5xl font-bold mb-6 font-heading text-foreground leading-tight">
                        {products[0].name}
                      </h3>
                      <div className="prose prose-xl max-w-none font-body text-muted-foreground">
                        <p className="whitespace-pre-line leading-relaxed text-lg">
                          {products[0].description}
                        </p>
                      </div>
                    </div>
                    
                    {products[0].rating && (
                      <div className="flex items-center mb-8">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-6 h-6 ${i < Math.floor(products[0].rating!) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <span className="ml-3 text-xl text-muted-foreground font-medium">
                          ({products[0].rating})
                        </span>
                      </div>
                    )}

                    <div className="mb-10">
                      <div className="flex items-baseline gap-4">
                        <span className="text-5xl font-bold text-primary">₹{products[0].price}</span>
                        {products[0].original_price && products[0].original_price > products[0].price && (
                          <span className="text-2xl text-muted-foreground line-through">
                            ₹{products[0].original_price}
                          </span>
                        )}
                      </div>
                      <p className="text-base text-muted-foreground mt-2">Free shipping across India</p>
                    </div>

                    <div className="space-y-4">
                      <Button 
                        onClick={() => handleAddToCart(products[0])}
                        size="lg"
                        className="w-full flex items-center justify-center gap-3 text-xl py-8 font-body bg-primary hover:bg-primary/90 rounded-xl"
                      >
                        <ShoppingCart className="w-6 h-6" />
                        Add to Cart - ₹{products[0].price}
                      </Button>
                      <Button 
                        onClick={() => {
                          handleAddToCart(products[0]);
                          navigate('/checkout');
                        }}
                        size="lg"
                        variant="outline"
                        className="w-full flex items-center justify-center gap-3 text-xl py-8 font-body border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-xl"
                      >
                        Buy Now - ₹{products[0].price}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Multiple products - enhanced grid layout with fixed image display
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="relative group">
                    <div className="w-full h-72 bg-gray-50 p-4 flex items-center justify-center">
                      <img
                        src={product.image_url || '/placeholder.svg'}
                        alt={product.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <button
                      onClick={() => handleToggleFavorite(product)}
                      className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${isFavorite(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                    {product.original_price && product.original_price > product.price && (
                      <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-2 py-1 rounded text-sm font-medium">
                        Save {Math.round(((product.original_price - product.price) / product.original_price) * 100)}%
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 font-heading">{product.name}</h3>
                    <p className="text-muted-foreground mb-4 font-body line-clamp-2">{product.description}</p>
                    
                    {product.rating && (
                      <div className="flex items-center mb-3">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < Math.floor(product.rating!) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-muted-foreground">
                          ({product.rating})
                        </span>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                          {product.original_price && product.original_price > product.price && (
                            <span className="text-sm text-muted-foreground line-through ml-2">
                              ₹{product.original_price}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Button 
                          onClick={() => handleAddToCart(product)}
                          className="w-full flex items-center justify-center gap-2 font-body"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Add to Cart
                        </Button>
                        <Button 
                          onClick={() => {
                            handleAddToCart(product);
                            navigate('/checkout');
                          }}
                          variant="outline"
                          className="w-full flex items-center justify-center gap-2 font-body border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground font-body">No featured products available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};
