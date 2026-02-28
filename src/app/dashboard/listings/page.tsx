import ListingsView from './listings-view';
import { wasteListings } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ListingsPage() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="space-y-6 flex flex-col items-center justify-center h-full">
         <Card className="max-w-lg text-center">
            <CardHeader>
                <div className="mx-auto bg-destructive/10 text-destructive rounded-full w-16 h-16 flex items-center justify-center">
                    <AlertTriangle className="w-8 h-8" />
                </div>
                <CardTitle className="font-headline pt-4">Google Maps API Key is Missing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p>
                To display the interactive map, you need to provide a Google Maps API key. 
                Please create a <code>.env.local</code> file in your project root and add your key.
                </p>
                <pre className="p-2 rounded-md bg-muted text-sm text-muted-foreground">
                <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY"</code>
                </pre>
                <Button asChild>
                    <Link href="https://developers.google.com/maps/documentation/javascript/get-api-key" target="_blank">
                        Get an API Key
                    </Link>
                </Button>
            </CardContent>
         </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
       <h1 className="text-3xl font-bold font-headline">Nearby Listings</h1>
       <div className="flex-grow min-h-0">
         <ListingsView listings={wasteListings} apiKey={apiKey} />
       </div>
    </div>
  );
}
