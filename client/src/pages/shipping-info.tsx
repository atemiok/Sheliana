import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, MapPin, AlertCircle } from "lucide-react";

export default function ShippingInformation() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="font-heading text-4xl font-bold mb-6 text-center">Shipping Information</h1>
      <p className="text-lg text-muted-foreground text-center mb-12">
        We strive to deliver your fashion essentials as quickly and safely as possible.
      </p>

      <div className="space-y-8">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6 flex items-start gap-4">
            <Truck className="w-8 h-8 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-xl mb-2">Free Shipping Policy</h3>
              <p className="text-muted-foreground">
                Enjoy <span className="font-bold text-foreground">Free Shipping</span> on all orders above <span className="font-bold text-foreground">KES 3,000</span>. 
                For orders below this amount, a standard shipping fee of KES 250 applies.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" /> Nairobi Delivery
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-2">
                Orders within Nairobi are typically delivered within:
              </p>
              <p className="text-2xl font-bold text-primary">24 Hours</p>
              <p className="text-sm text-muted-foreground mt-2">
                (Next day delivery for orders placed before 4 PM)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="w-5 h-5" /> Upcountry Delivery
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-2">
                Deliveries to other towns and regions across Kenya take:
              </p>
              <p className="text-2xl font-bold text-primary">2 - 3 Days</p>
              <p className="text-sm text-muted-foreground mt-2">
                Via our trusted courier partners (Wells Fargo, G4S, EasyCoach).
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" /> Important Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <ul className="list-disc list-inside space-y-2">
              <li>We currently only ship within <strong>Kenya</strong>.</li>
              <li>Ensure your delivery address and phone number are correct at checkout to avoid delays.</li>
              <li>You will receive an SMS notification when your order is out for delivery.</li>
              <li>Deliveries are made Monday through Saturday. No deliveries on Sundays and Public Holidays.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
