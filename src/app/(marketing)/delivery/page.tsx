import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from "@/lib/data";

export default function DeliveryPage() {
  const deliveryImage = placeholderImages.find((p) => p.id === "listing-image-2");

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter mb-6">
            For Delivery Partners
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            EcoShift works like a delivery network for waste. Delivery partners pick up waste from generators and deliver it safely to collectors who need the same material.
          </p>
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How Delivery Partners Help</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Pickup from Generators</h3>
                  <p className="text-muted-foreground">Collect waste from hotels, restaurants, shops, and other businesses.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Match the Right Waste</h3>
                  <p className="text-muted-foreground">Move recyclable or organic waste to the collector who has requested that exact material.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Track Deliveries</h3>
                  <p className="text-muted-foreground">Follow pickup, transit, and drop-off status like a waste logistics network.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Button size="lg" asChild>
            <Link href="/register">Join as Delivery Partner</Link>
          </Button>
        </div>
        <div className="relative h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
          {deliveryImage && (
            <Image
              src={deliveryImage.imageUrl}
              alt="Waste pickup delivery partner"
              fill
              style={{ objectFit: "cover" }}
              className="bg-muted"
              data-ai-hint={deliveryImage.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
