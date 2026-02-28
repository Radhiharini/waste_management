import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from '@/lib/data';

export default function RecyclerPage() {
    const recyclerImage = placeholderImages.find(p => p.id === "listing-image-1");
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl order-last md:order-first">
            {recyclerImage && (
                <Image
                src={recyclerImage.imageUrl}
                alt="Cardboard for recycling"
                fill
                style={{ objectFit: 'cover' }}
                className="bg-muted"
                data-ai-hint={recyclerImage.imageHint}
                />
            )}
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter mb-6">
            For Recyclers & Composter
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Find a steady stream of recyclable materials and organic waste. EcoShift connects you directly with local businesses, helping you optimize your collection routes and grow your operation.
          </p>
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Why Join EcoShift?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Discover Nearby Waste</h3>
                  <p className="text-muted-foreground">Use our interactive map to find and accept waste pickups in your area.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Verified Sources</h3>
                  <p className="text-muted-foreground">Access consistent, high-quality waste streams from verified local businesses.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Streamline Your Logistics</h3>
                  <p className="text-muted-foreground">Manage your pickups and plan your routes efficiently through our dashboard.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Button size="lg" asChild>
            <Link href="/register">Become a Partner</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
