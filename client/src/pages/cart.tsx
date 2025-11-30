import { Link } from "wouter";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6 text-primary">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="font-heading text-3xl font-bold mb-4">Your bag is empty</h1>
        <p className="text-muted-foreground mb-8 max-w-md text-lg">Looks like you haven't added any items to your cart yet. Explore our latest collections to find something you love.</p>
        <Link href="/shop">
          <Button size="lg" className="rounded-full px-8 h-12 text-lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Shopping Bag ({items.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 p-6 bg-card rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-28 h-28 bg-secondary/20 rounded-xl overflow-hidden flex-shrink-0 border">
                <img src={item.images[0].url} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.category} • {item.forGender}</p>
                  </div>
                  <p className="font-bold text-lg text-primary">KES {item.price.toLocaleString()}</p>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-4 bg-secondary/30 rounded-full p-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-full hover:bg-background"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="font-medium w-4 text-center">{item.quantity}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-full hover:bg-background"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-muted-foreground hover:text-destructive transition-colors"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" /> Remove
                  </Button>
                </div>
              </div>
            </div>
          ))}

          <Button variant="outline" onClick={clearCart} className="mt-4 border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive">
            Clear Cart
          </Button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card p-8 rounded-2xl border shadow-lg sticky top-24">
            <h2 className="font-heading text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">KES {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping Estimate</span>
                <span className="font-medium">KES 250</span>
              </div>
              <div className="border-t border-dashed pt-4 flex justify-between items-end">
                <span className="font-bold text-lg">Total</span>
                <div className="text-right">
                  <span className="block font-bold text-2xl text-primary">KES {(total + 250).toLocaleString()}</span>
                  <span className="text-xs text-muted-foreground">Including VAT</span>
                </div>
              </div>
            </div>

            <Link href="/checkout">
              <Button className="w-full h-14 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-xl transition-all" size="lg">
                Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <div className="mt-6 flex items-center justify-center gap-4 text-muted-foreground opacity-70 grayscale">
              <span className="text-[10px] uppercase tracking-wider font-bold">Secured by M-Pesa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
