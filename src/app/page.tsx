import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PackagePlus, Map, BarChart3, ArrowRight, Truck } from 'lucide-react';
import Logo from '@/components/logo';
import { placeholderImages } from '@/lib/data';

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === "hero-landing");

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/marketplace">Marketplace</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Sign Up <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </nav>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter">
                Transforming Waste, Empowering Communities.
              </h1>
              <p className="text-lg text-muted-foreground">
                EcoShift is a digital waste delivery platform where generators post waste, delivery partners collect it, and collectors receive the material they need.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/generator">I'm a Waste Generator</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/delivery">I'm a Delivery Partner</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/recycler">I'm a Collector</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              {heroImage && 
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{objectFit: 'cover'}}
                  className="bg-muted"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              }
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </div>
        </section>

        <section id="features" className="bg-card py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">A Revolution in Recycling</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform provides the tools to create a structured, transparent, and efficient recycling ecosystem.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/generator" className="block">
                <Card className="text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                      <PackagePlus className="w-8 h-8" />
                    </div>
                    <CardTitle className="font-headline pt-4">Effortless Waste Listing</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Quickly post recyclable and organic waste so the right delivery partner can pick it up.</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/delivery" className="block">
                <Card className="text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                      <Truck className="w-8 h-8" />
                    </div>
                    <CardTitle className="font-headline pt-4">Delivery Partner Network</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Pickup waste from generators and deliver it to collectors who requested that same type of material.</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/marketplace" className="block">
                <Card className="text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                      <Map className="w-8 h-8" />
                    </div>
                    <CardTitle className="font-headline pt-4">Browse the Marketplace</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Collectors can find available waste and receive deliveries through a more structured matching flow.</p>
                  </CardContent>
                </Card>
              </Link>
              <Card className="text-center shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                    <BarChart3 className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline pt-4">Real-Time Impact Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Track waste diversion, CO₂ reduction, and ward-level performance on a dynamic, live dashboard.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} EcoShift. All rights reserved.</p>
          <Logo/>
        </div>
      </footer>
    </div>
  );
}
