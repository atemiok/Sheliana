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
import { Loader2, Smartphone, CheckCircle2 } from "lucide-react";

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
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-bold mb-8 text-center">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        
        {/* Form Section */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Contact Info */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
                  Contact & Delivery
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input 
                    id="fullName" 
                    required 
                    placeholder="John Doe"
                    className="h-12 bg-secondary/10"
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
                    className="h-12 bg-secondary/10"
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
                    className="h-12 bg-secondary/10"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            {/* 2. Payment Info */}
            <Card className="border-primary/20 shadow-xl shadow-primary/5 overflow-hidden">
              <CardHeader className="bg-primary/5 border-b border-primary/10">
                <CardTitle className="text-primary flex items-center gap-2">
                   <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                   M-Pesa Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 pt-8">
                <div className="bg-secondary/30 p-6 rounded-xl border text-sm space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white rounded-full shadow-sm">
                      <Smartphone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base">How to Pay</h4>
                      <p className="text-muted-foreground">Follow these steps on your phone</p>
                    </div>
                  </div>
                  <ol className="space-y-3 list-decimal list-inside marker:text-primary marker:font-bold">
                    <li>Go to <strong>M-Pesa</strong> Menu</li>
                    <li>Select <strong>Lipa na M-Pesa</strong></li>
                    <li>Select <strong>Pay Bill</strong></li>
                    <li>Enter Business No. <span className="inline-block bg-white px-2 py-0.5 rounded border font-mono font-bold text-primary text-base mx-1">{PAYBILL_NUMBER}</span></li>
                    <li>Enter Account No. <span className="inline-block bg-white px-2 py-0.5 rounded border font-mono font-bold text-primary text-base mx-1">{PAYBILL_ACCOUNT}</span></li>
                    <li>Enter Amount <span className="inline-block bg-white px-2 py-0.5 rounded border font-mono font-bold text-primary text-base mx-1">KES {finalTotal.toLocaleString()}</span></li>
                    <li>Enter PIN and Send</li>
                  </ol>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="mpesaCode" className="text-base font-semibold">Enter M-Pesa Confirmation Code</Label>
                  <Input 
                    id="mpesaCode" 
                    required 
                    placeholder="e.g. QKH1234567" 
                    className="uppercase tracking-widest font-mono h-14 text-lg border-primary/20 focus:border-primary"
                    maxLength={10}
                    value={formData.mpesaCode}
                    onChange={e => setFormData({...formData, mpesaCode: e.target.value.toUpperCase()})}
                  />
                  <div className="flex items-start gap-2 text-xs text-muted-foreground bg-secondary/20 p-3 rounded-md">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p>We will verify this code manually. Your order will be marked as "Pending Verification" until confirmed.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full h-14 text-lg rounded-full shadow-lg shadow-primary/20" disabled={isSubmitting}>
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
          <Card className="sticky top-24 border-none shadow-lg bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Your Order</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-secondary/30 rounded-lg overflow-hidden border">
                      <img src={item.images[0].url} alt={item.name} className="w-full h-full object-cover" />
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
