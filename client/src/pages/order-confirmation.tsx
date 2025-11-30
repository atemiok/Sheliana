import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingBag } from "lucide-react";

export default function OrderConfirmation() {
  const [match, params] = useRoute("/order-confirmation/:id");
  const orderId = params?.id;

  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center max-w-2xl">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-500">
        <CheckCircle2 className="w-12 h-12" />
      </div>
      
      <h1 className="font-heading text-4xl font-bold mb-4">Order Received!</h1>
      <p className="text-xl text-muted-foreground mb-8">
        Thank you for your purchase. Your order <span className="font-mono font-bold text-foreground">#{orderId}</span> has been placed successfully.
      </p>

      <div className="bg-secondary/30 p-6 rounded-xl w-full mb-8 text-left border">
        <h3 className="font-bold mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
          Status: Pending Verification
        </h3>
        <p className="text-sm text-muted-foreground">
          We are currently verifying your M-Pesa payment. You will receive an SMS confirmation shortly once the verification is complete.
        </p>
      </div>

      <Link href="/shop">
        <Button size="lg" className="rounded-full px-8">
          Continue Shopping <ShoppingBag className="ml-2 w-4 h-4" />
        </Button>
      </Link>
    </div>
  );
}
