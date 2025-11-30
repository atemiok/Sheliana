import { useRoute, Link } from "wouter";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, ShoppingCart, Check, Star, ShieldCheck, RefreshCcw, AlertTriangle, XCircle } from "lucide-react";
import NotFound from "@/pages/not-found";
import { ProductGallery } from "@/components/product-gallery";
import { Badge } from "@/components/ui/badge";

export default function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const { addItem } = useCart();

  if (!match) return <NotFound />;

  const product = products.find(p => p.id === parseInt(params.id));
  if (!product) return <NotFound />;

  const isOutOfStock = product.stockStatus === "OUT_OF_STOCK";
  const isLowStock = product.stockStatus === "LOW_STOCK";

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/shop">
        <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all text-muted-foreground hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery Column */}
        <div>
          <ProductGallery images={product.images} />
        </div>

        {/* Info Column */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="text-primary hover:bg-secondary">
              {product.category}
            </Badge>
            <Badge variant="outline" className="text-muted-foreground">
              {product.forGender}
            </Badge>
             {product.isNew && (
              <Badge className="bg-primary text-primary-foreground">New Arrival</Badge>
            )}
          </div>

          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 leading-tight text-foreground">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-6 mb-8 pb-8 border-b">
            <span className="text-3xl font-bold text-primary">
              KES {product.price.toLocaleString()}
            </span>
            <div className="flex items-center text-amber-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
              <span className="text-muted-foreground ml-2 text-base">(4.9 / 5)</span>
            </div>
          </div>

          <div className="prose prose-neutral max-w-none mb-8">
            <h3 className="text-lg font-bold mb-2">Description</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex gap-4 mb-8">
            <Button 
              size="lg" 
              className={`flex-1 text-lg h-14 rounded-full shadow-lg ${isOutOfStock ? "bg-muted text-muted-foreground shadow-none" : "shadow-primary/20"}`} 
              onClick={() => addItem(product)}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? (
                <>Out of Stock</>
              ) : (
                <><ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart</>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground bg-secondary/20 p-6 rounded-xl">
            {isOutOfStock ? (
              <div className="flex items-center gap-3 col-span-2 text-destructive font-medium">
                <XCircle className="w-5 h-5" />
                <span>Currently Out of Stock</span>
              </div>
            ) : isLowStock ? (
              <div className="flex items-center gap-3 col-span-2 text-amber-600 font-medium">
                <AlertTriangle className="w-5 h-5" />
                <span>Low Stock - Order Soon!</span>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>In Stock & Ready to Ship</span>
              </div>
            )}
            
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span>Secure Payment via M-Pesa</span>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCcw className="w-5 h-5 text-primary" />
              <span>7-Day Return Policy</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-primary" />
              <span>Premium Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
