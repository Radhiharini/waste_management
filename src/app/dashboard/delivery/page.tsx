import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { deliveryRequests, users, wasteListings } from '@/lib/data';

function statusBadge(status: string) {
  if (status === 'delivered') {
    return 'bg-green-100 text-green-800';
  }

  if (status === 'picked_up') {
    return 'bg-blue-100 text-blue-800';
  }

  if (status === 'pickup_scheduled') {
    return 'bg-amber-100 text-amber-800';
  }

  return 'bg-primary/10 text-primary';
}

export default function DeliveryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Delivery Orders</h1>
        <p className="text-muted-foreground">
          When a collector orders waste, the delivery partner gets notified here, then picks up from the generator and delivers to the collector.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Active Delivery Flow</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Waste</TableHead>
                <TableHead>Generator</TableHead>
                <TableHead>Collector</TableHead>
                <TableHead>Delivery Partner</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveryRequests.map((request) => {
                const listing = wasteListings.find((item) => item.id === request.listingId);
                const generator = users.find((user) => user.id === request.generatorId);
                const collector = users.find((user) => user.id === request.collectorId);
                const deliveryPartner = users.find((user) => user.id === request.deliveryPartnerId);

                return (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div className="font-medium">{listing?.title || request.wasteType}</div>
                      <div className="text-xs text-muted-foreground">{request.quantity}</div>
                    </TableCell>
                    <TableCell>{generator?.name || 'Generator'}</TableCell>
                    <TableCell>{collector?.name || 'Collector'}</TableCell>
                    <TableCell>{deliveryPartner?.name || 'Delivery Partner'}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={statusBadge(request.status)}>
                        {request.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {deliveryRequests.map((request) => (
          <Card key={request.id}>
            <CardHeader>
              <CardTitle className="font-headline">{request.wasteType}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p><span className="font-medium text-foreground">Pickup:</span> {request.pickupArea}</p>
              <p><span className="font-medium text-foreground">Drop-off:</span> {request.dropoffArea}</p>
              <p><span className="font-medium text-foreground">Flow:</span> Collector order -> Delivery notified -> Pickup from generator -> Drop to collector</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
