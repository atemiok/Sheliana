import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Phone, Mail, Truck, Clock } from "lucide-react";

export default function CustomerCare() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="font-heading text-4xl font-bold mb-6 text-center">Customer Care</h1>
      <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
        At Sheliana, your satisfaction is our top priority. We are dedicated to providing you with the best shopping experience possible.
      </p>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" /> Operating Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-2">
              Our customer service team is available to assist you during the following hours:
            </p>
            <p className="font-medium">Monday – Saturday: 9:00 AM – 6:00 PM EAT</p>
            <p className="font-medium">Sunday: Closed</p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Order Help</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>Need help with placing an order?</p>
              <p>Want to track your delivery?</p>
              <p>Issues with payment?</p>
              <div className="pt-4">
                <Link href="/contact">
                  <a className="text-primary font-medium hover:underline">Contact Support &rarr;</a>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Product Inquiries</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>Questions about sizing?</p>
              <p>Need more details about a fabric?</p>
              <p>Looking for a specific item?</p>
              <div className="pt-4">
                 <Link href="/contact">
                  <a className="text-primary font-medium hover:underline">Ask an Expert &rarr;</a>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-secondary/20 border-primary/20">
          <CardContent className="p-8 text-center">
            <h3 className="font-heading text-2xl font-bold mb-4">Still need help?</h3>
            <p className="text-muted-foreground mb-6">
              If you need help, contact us directly via phone or email on our Contact Us page.
            </p>
            <Link href="/contact">
               <a className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium shadow-lg hover:bg-primary/90 transition-colors">
                 Contact Us Directly
               </a>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
