import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const Favorites = () => {
  const { state: favoritesState, removeFromFavorites } = useFavorites();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleMoveToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      variant: item.variant,
    });
    removeFromFavorites(item.id);
    toast({
      title: "Moved to cart",
      description: `${item.name} has been moved to your cart.`,
    });
  };

  const handleRemoveFavorite = (item: any) => {
    removeFromFavorites(item.id);
    toast({
      title: "Removed from favorites",
      description: `${item.name} has been removed from your favorites.`,
    });
  };

  if (favoritesState.items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-4">
              Start adding products to your favorites to see them here.
            </p>
            <Button onClick={() => window.location.hash = "shop"} variant="cta">
              Browse Products
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <Badge variant="secondary">{favoritesState.items.length}</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoritesState.items.map((item) => (
            <Card key={item.id} className="group hover:shadow-elegant transition-smooth">
              <CardContent className="p-6">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                {item.variant && (
                  <p className="text-sm text-muted-foreground mb-2">{item.variant}</p>
                )}
                <p className="text-2xl font-bold text-primary mb-4">₹{item.price}</p>
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleMoveToCart(item)}
                    className="flex-1"
                    variant="cta"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    onClick={() => handleRemoveFavorite(item)}
                    variant="outline"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;