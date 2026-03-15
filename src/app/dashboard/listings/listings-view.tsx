'use client';

import { useState } from 'react';
import type { WasteListing } from '@/lib/types';
import { APIProvider, Map, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface ListingsViewProps {
  listings: WasteListing[];
  apiKey: string;
}

export default function ListingsView({ listings, apiKey }: ListingsViewProps) {
  const [selectedListing, setSelectedListing] = useState<WasteListing | null>(null);
  const [orderedListingIds, setOrderedListingIds] = useState<string[]>([]);
  const { toast } = useToast();

  const center = { lat: 9.9252, lng: 78.1198 }; // Madurai center

  function handleOrder(listing: WasteListing) {
    if (orderedListingIds.includes(listing.id)) {
      return;
    }

    setOrderedListingIds((current) => [...current, listing.id]);
    toast({
      title: 'Collector order placed',
      description: 'The delivery partner has been notified to pick up this waste from the generator and deliver it to the collector.',
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 h-[400px] lg:h-full rounded-lg overflow-hidden border shadow-md">
        <APIProvider apiKey={apiKey}>
          <Map
            mapId="ecoshift-map"
            defaultCenter={center}
            defaultZoom={12}
            gestureHandling={'greedy'}
            disableDefaultUI={true}
          >
            {listings.map((listing) => (
              <AdvancedMarker
                key={listing.id}
                position={listing.location}
                onClick={() => setSelectedListing(listing)}
              />
            ))}

            {selectedListing && (
              <InfoWindow
                position={selectedListing.location}
                onCloseClick={() => setSelectedListing(null)}
              >
                <div className="p-2 max-w-xs">
                  <h4 className="font-bold font-headline">{selectedListing.title}</h4>
                  <p className="text-sm">{selectedListing.category}</p>
                  <p className="text-sm text-muted-foreground">{selectedListing.quantity}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Pickup: {selectedListing.pickupAddress}
                  </p>
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      </div>
      <div className="lg:col-span-1 h-full flex flex-col">
        <h3 className="text-lg font-semibold mb-2">Collector Orders</h3>
        <ScrollArea className="flex-grow border rounded-lg">
          <div className="space-y-4 p-4">
            {listings.map((listing) => (
              <Card key={listing.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                    <div className="relative h-40 w-full rounded-t-lg overflow-hidden mb-4 -mt-4 -mx-4">
                         <Image src={listing.imageUrl} alt={listing.title} layout="fill" objectFit="cover" data-ai-hint={listing.imageHint} />
                    </div>
                  <CardTitle className="font-headline text-base">{listing.title}</CardTitle>
                  <div className="flex justify-between items-center">
                    <CardDescription>{listing.quantity}</CardDescription>
                     <Badge variant={listing.status === 'available' ? 'default' : 'secondary'} className={listing.status === 'accepted' ? 'bg-amber-200 text-amber-800' : ''}>
                      {listing.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{listing.description}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Generator address:</span> {listing.pickupAddress}
                  </p>
                  {orderedListingIds.includes(listing.id) ? (
                    <div className="mt-3 rounded-lg bg-primary/5 p-3 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Order flow started:</span> collector ordered this waste, and the delivery person has been notified.
                    </div>
                  ) : null}
                </CardContent>
                <CardFooter className="grid w-full gap-2">
                  <Button className="w-full" onClick={() => handleOrder(listing)} disabled={orderedListingIds.includes(listing.id)}>
                    {orderedListingIds.includes(listing.id) ? 'Delivery Notified' : 'Order Waste'}
                  </Button>
                  <Button
                    className="w-full"
                    variant="secondary"
                    onClick={() => setSelectedListing(listing)}
                  >
                    View on Map
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
