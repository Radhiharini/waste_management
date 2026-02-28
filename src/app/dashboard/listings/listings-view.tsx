'use client';

import { useState } from 'react';
import type { WasteListing } from '@/lib/types';
import { APIProvider, Map, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

interface ListingsViewProps {
  listings: WasteListing[];
  apiKey: string;
}

export default function ListingsView({ listings, apiKey }: ListingsViewProps) {
  const [selectedListing, setSelectedListing] = useState<WasteListing | null>(null);

  const center = { lat: 9.9252, lng: 78.1198 }; // Madurai center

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
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      </div>
      <div className="lg:col-span-1 h-full flex flex-col">
        <h3 className="text-lg font-semibold mb-2">Available Pickups</h3>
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
                </CardContent>
                <CardFooter>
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
