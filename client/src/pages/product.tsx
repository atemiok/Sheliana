import { useRoute, Link } from "wouter";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, ShoppingCart, Check, Star } from "lucide-react";
import NotFound from "@/pages/not-found";

export default function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const { addItem } = useCart();

  if (!match) return <NotFound />;

  const product = products.find(p => p.id === parseInt(params.id));
  if (!product) return <NotFound />;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/shop">
        <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
        </Button>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Column */}
        <div className="relative aspect-square bg-secondary/30 rounded-2xl overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info Column */}
        <div className="flex flex-col justify-center">
          <div className="mb-2">
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-primary">
              KES {product.price.toLocaleString()}
            </span>
            <div className="flex items-center text-yellow-400 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <span className="text-muted-foreground ml-1">(4.9)</span>
            </div>
          </div>

          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <Check className="w-3 h-3" />
              </div>
              <span>In Stock & Ready to Ship</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <Check className="w-3 h-3" />
              </div>
              <span>1 Year Warranty Included</span>
            </div>
          </div>

          <div className="flex gap-4">
            <Button size="lg" className="flex-1 text-lg h-14 rounded-full" onClick={() => addItem(product)}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
