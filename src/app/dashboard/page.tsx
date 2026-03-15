import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { deliveryRequests, wardStats, wasteDiversionData, wasteListings } from '@/lib/data';
import { ArrowUpRight, Recycle, Leaf, Truck } from 'lucide-react';
import WardPerformanceChart from '@/components/dashboard/ward-performance-chart';
import WasteDiversionChart from '@/components/dashboard/waste-diversion-chart';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
    const totalDiverted = wasteListings.reduce((acc, listing) => acc + listing.landfillDiversion, 0);
    const totalCo2Reduction = wasteListings.reduce((acc, listing) => acc + listing.co2Reduction, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Waste Diverted</CardTitle>
            <Recycle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDiverted} kg</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Est. CO₂ Reduction</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCo2Reduction} kg</div>
            <p className="text-xs text-muted-foreground">+18.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wasteListings.filter(l => l.status === 'available').length}</div>
            <p className="text-xs text-muted-foreground">+5 since yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivery Notifications</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deliveryRequests.length}</div>
            <p className="text-xs text-muted-foreground">Collector orders sent to delivery partners</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="col-span-1 lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Waste Diversion Trend (Last 6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <WasteDiversionChart data={wasteDiversionData} />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Top Performing Wards</CardTitle>
          </CardHeader>
          <CardContent>
            <WardPerformanceChart data={wardStats} />
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Recent Listings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {wasteListings.slice(0, 3).map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">{listing.title}</TableCell>
                  <TableCell>{listing.category}</TableCell>
                  <TableCell className="text-right">{listing.quantity}</TableCell>
                  <TableCell>
                    <Badge variant={listing.status === 'available' ? 'default' : 'secondary'} className={listing.status === 'accepted' ? 'bg-amber-200 text-amber-800' : ''}>
                      {listing.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
