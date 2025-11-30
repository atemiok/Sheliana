import { Link } from "wouter";
import { Product } from "@/lib/data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <Card className="group overflow-hidden border-none shadow-none hover:shadow-lg transition-all duration-300 bg-card">
      <Link href={`/product/${product.id}`}>
        <div className="cursor-pointer relative aspect-square overflow-hidden bg-secondary/50 rounded-t-lg">
          {product.isNew && (
            <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
              NEW
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>
      </Link>
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-medium">
          {product.category}
        </div>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-heading font-semibold text-lg leading-tight mb-2 cursor-pointer hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="font-bold text-primary text-lg">
          KES {product.price.toLocaleString()}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2 group-hover:bg-primary/90" 
          onClick={() => addItem(product)}
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
