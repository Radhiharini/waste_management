import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from '@/lib/data';
import CollectorRequestForm from "./collector-request-form";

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
            For Collectors, Recyclers & Composters
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Tell EcoShift what waste you need. Generators post available waste, delivery partners move it, and you receive the material that matches your requirement.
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
                  <p className="text-muted-foreground">Discover matching waste requests and available listings in your area.</p>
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
                  <p className="text-muted-foreground">Receive waste through delivery partners instead of managing every pickup yourself.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Button size="lg" asChild>
            <Link href="/register">Register as Collector</Link>
          </Button>
        </div>
      </div>
      <div className="mt-16 max-w-2xl">
        <CollectorRequestForm />
      </div>
    </div>
  );
}
