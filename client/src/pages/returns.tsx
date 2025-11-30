import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCcw, CheckCircle2, XCircle } from "lucide-react";

export default function ReturnsExchanges() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="font-heading text-4xl font-bold mb-6 text-center">Returns & Exchanges</h1>
      <p className="text-lg text-muted-foreground text-center mb-12">
        Shop with confidence. We offer a hassle-free return policy because we want you to love what you wear.
      </p>

      <div className="space-y-8">
        <Card className="bg-secondary/20 border-none">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
              <RefreshCcw className="w-8 h-8" />
            </div>
            <h2 className="font-heading text-2xl font-bold mb-2">7 Days Money Back Guarantee</h2>
            <p className="text-muted-foreground">
              If you are not completely satisfied with your purchase, you can return it within 7 days of delivery for a full refund or exchange.
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Return Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                  Items must be unused, unworn, and unwashed.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                  All original tags and packaging must be intact.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                  Proof of purchase (order number) is required.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                  Shoes must be returned in their original box.
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-red-600 flex items-center gap-2">
                <XCircle className="w-5 h-5" /> Non-Returnable Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  Jewelry and accessories (for hygiene reasons).
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  Swimwear and underwear.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  Items marked as "Final Sale" or "Clearance".
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>How to Initiate a Return</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <ol className="list-decimal list-inside space-y-4">
              <li>
                <strong>Contact Us:</strong> Reach out to our customer care team at <span className="font-medium text-foreground">contact@sheliana.co.ke</span> or call <span className="font-medium text-foreground">0754 961 079</span> with your Order ID and reason for return.
              </li>
              <li>
                <strong>Pack your Item:</strong> Securely pack the item in its original packaging.
              </li>
              <li>
                <strong>Ship it Back:</strong> We will provide you with instructions on how to send the package back to us. (Return shipping costs may apply unless the item is defective).
              </li>
              <li>
                <strong>Refund/Exchange:</strong> Once we receive and inspect your return, we will process your refund or ship out your exchange item within 3-5 business days.
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
