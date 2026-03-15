import type { DeliveryRequest, User, WasteListing, WardStat, TimeSeriesDataPoint, ImagePlaceholder } from './types';
import { placeholderImages as allImages } from './placeholder-images';

export const placeholderImages: ImagePlaceholder[] = allImages;

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Anbu Selvan',
    email: 'anbu@hotelprem.com',
    avatarUrl: allImages.find(p => p.id === 'user-avatar-1')?.imageUrl || '',
    type: 'generator',
    ward: 'Ward 85',
  },
  {
    id: 'user-2',
    name: 'Priya Recycling',
    email: 'contact@priyarecycling.com',
    avatarUrl: 'https://picsum.photos/seed/202/100/100',
    type: 'collector',
    ward: 'Ward 72',
  },
  {
    id: 'user-3',
    name: 'Maran Logistics',
    email: 'dispatch@maranlogistics.com',
    avatarUrl: 'https://picsum.photos/seed/203/100/100',
    type: 'delivery',
    ward: 'Ward 64',
  },
];

export const wasteListings: WasteListing[] = [
  {
    id: 'listing-1',
    generatorId: 'user-1',
    title: 'Cardboard Boxes from Market',
    description: 'Approx 50kg of flattened cardboard boxes from daily shipments. Available for pickup every evening.',
    category: 'Recyclable - Paper',
    quantity: '50 kg',
    pickupAddress: '12 Market Road, Near Flower Bazaar, Madurai',
    imageUrl: allImages.find(p => p.id === 'listing-image-1')?.imageUrl || '',
    imageHint: 'cardboard recycling',
    location: { lat: 9.9191, lng: 78.1196 },
    status: 'available',
    co2Reduction: 125,
    landfillDiversion: 50,
    createdAt: '2024-07-29T10:00:00Z',
  },
  {
    id: 'listing-2',
    generatorId: 'user-1',
    title: 'Plastic Water Bottles',
    description: 'Large collection of PET water bottles from our hotel rooms. About 200-300 bottles daily.',
    category: 'Recyclable - Plastic',
    quantity: '25 kg',
    pickupAddress: 'Hotel Prem, West Masi Street, Madurai',
    imageUrl: allImages.find(p => p.id === 'listing-image-2')?.imageUrl || '',
    imageHint: 'plastic bottles',
    location: { lat: 9.9252, lng: 78.1198 },
    status: 'available',
    co2Reduction: 40,
    landfillDiversion: 25,
    createdAt: '2024-07-29T11:30:00Z',
  },
  {
    id: 'listing-3',
    generatorId: 'user-1',
    title: 'Organic Kitchen Waste',
    description: 'Vegetable peels, fruit scraps, and other organic matter from our restaurant kitchen. Approx. 100kg daily.',
    category: 'Organic - Food Waste',
    quantity: '100 kg',
    pickupAddress: 'Kitchen Back Gate, Hotel Prem, Ward 85, Madurai',
    imageUrl: allImages.find(p => p.id === 'listing-image-3')?.imageUrl || '',
    imageHint: 'organic waste',
    location: { lat: 9.921, lng: 78.123 },
    status: 'accepted',
    co2Reduction: 66,
    landfillDiversion: 100,
    createdAt: '2024-07-28T09:00:00Z',
  },
];

export const wardStats: WardStat[] = [
  { ward: 'Ward 85', diverted: 4500, total: 6000, recyclingRate: 75 },
  { ward: 'Ward 72', diverted: 3800, total: 5500, recyclingRate: 69 },
  { ward: 'Ward 64', diverted: 5100, total: 6200, recyclingRate: 82 },
  { ward: 'Ward 91', diverted: 3200, total: 5000, recyclingRate: 64 },
  { ward: 'Ward 58', diverted: 4800, total: 5800, recyclingRate: 83 },
  { ward: 'Ward 88', diverted: 4200, total: 6100, recyclingRate: 68 },
];

export const wasteDiversionData: TimeSeriesDataPoint[] = [
  { date: 'Jan', 'Waste Diverted': 2400 },
  { date: 'Feb', 'Waste Diverted': 3100 },
  { date: 'Mar', 'Waste Diverted': 2800 },
  { date: 'Apr', 'Waste Diverted': 3500 },
  { date: 'May', 'Waste Diverted': 4100 },
  { date: 'Jun', 'Waste Diverted': 4800 },
];

export const deliveryRequests: DeliveryRequest[] = [
  {
    id: 'delivery-1',
    listingId: 'listing-3',
    generatorId: 'user-1',
    collectorId: 'user-2',
    deliveryPartnerId: 'user-3',
    wasteType: 'Organic - Food Waste',
    quantity: '100 kg',
    pickupArea: 'Hotel Prem Kitchen, Ward 85',
    dropoffArea: 'Priya Compost Yard, Ward 72',
    status: 'pickup_scheduled',
  },
  {
    id: 'delivery-2',
    listingId: 'listing-1',
    generatorId: 'user-1',
    collectorId: 'user-2',
    deliveryPartnerId: 'user-3',
    wasteType: 'Recyclable - Paper',
    quantity: '50 kg',
    pickupArea: 'Market Road, Ward 85',
    dropoffArea: 'Collector Sorting Hub, Ward 72',
    status: 'new',
  },
];
