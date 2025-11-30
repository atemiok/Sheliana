import { useState } from "react";
import { useLocation } from "wouter";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { PAYBILL_ACCOUNT, PAYBILL_NUMBER } from "@/lib/data";
import { Loader2 } from "lucide-react";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    mpesaCode: "",
  });

  const finalTotal = total + 250; // Including shipping

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In a real app, we would send this to the backend
    console.log("Order submitted:", { ...formData, items, total: finalTotal });

    clearCart();
    setIsSubmitting(false);
    
    // Generate a random order ID for demo
    const orderId = Math.floor(Math.random() * 10000) + 1000;
    setLocation(`/order-confirmation/${orderId}`);
  };

  if (items.length === 0) {
    setLocation("/cart");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-heading text-3xl font-bold mb-8 text-center">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        
        {/* Form Section */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>1. Contact & Delivery</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input 
                    id="fullName" 
                    required 
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone" 
                    required 
                    placeholder="0712 345 678"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Delivery Address</Label>
                  <Input 
                    id="address" 
                    required 
                    placeholder="Street, Building, Apartment"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            {/* 2. Payment Info */}
            <Card className="border-primary/50 shadow-lg shadow-primary/5">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-primary">2. M-Pesa Payment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="bg-secondary/50 p-4 rounded-lg border text-sm space-y-2">
                  <p><strong>Step 1:</strong> Go to M-Pesa on your phone</p>
                  <p><strong>Step 2:</strong> Select Pay Bill</p>
                  <p><strong>Step 3:</strong> Enter Business No. <span className="font-mono font-bold text-primary text-lg">{PAYBILL_NUMBER}</span></p>
                  <p><strong>Step 4:</strong> Enter Account No. <span className="font-mono font-bold text-primary text-lg">{PAYBILL_ACCOUNT}</span></p>
                  <p><strong>Step 5:</strong> Enter Amount <span className="font-mono font-bold text-primary text-lg">KES {finalTotal.toLocaleString()}</span></p>
                  <p><strong>Step 6:</strong> Enter PIN and Send</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mpesaCode">Enter M-Pesa Confirmation Code</Label>
                  <Input 
                    id="mpesaCode" 
                    required 
                    placeholder="e.g. QKH1234567" 
                    className="uppercase tracking-widest font-mono"
                    maxLength={10}
                    value={formData.mpesaCode}
                    onChange={e => setFormData({...formData, mpesaCode: e.target.value.toUpperCase()})}
                  />
                  <p className="text-xs text-muted-foreground">
                    We'll verify this code before processing your order.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full h-14 text-lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...
                </>
              ) : (
                "Complete Order"
              )}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Your Order</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-secondary/30 rounded overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium line-clamp-1">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-semibold">
                      KES {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
                
                <Separator className="my-4" />
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>KES {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>KES 250</span>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span className="text-primary">KES {finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
