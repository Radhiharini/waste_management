import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from '@/lib/data';

export default function GeneratorPage() {
  const generatorImage = placeholderImages.find(p => p.id === "listing-image-3");

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter mb-6">
            For Waste Generators
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Turn your waste into a resource. EcoShift makes it easy for hotels, restaurants, and businesses to connect with recyclers, reduce landfill costs, and contribute to a circular economy.
          </p>
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Key Benefits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Effortless Listing</h3>
                  <p className="text-muted-foreground">Use our AI assistant to quickly categorize your waste and create listings in minutes.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Scheduled Pickups</h3>
                  <p className="text-muted-foreground">Connect with verified recyclers who can pick up your waste on a regular schedule that works for you.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Track Your Impact</h3>
                  <p className="text-muted-foreground">See how much waste you've diverted from landfills and the positive environmental impact you've made.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Button size="lg" asChild>
            <Link href="/register">Start Listing Your Waste</Link>
          </Button>
        </div>
        <div className="relative h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
          {generatorImage && (
            <Image
              src={generatorImage.imageUrl}
              alt="Organic kitchen waste"
              fill
              style={{ objectFit: 'cover' }}
              className="bg-muted"
              data-ai-hint={generatorImage.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
