export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  type: 'generator' | 'collector' | 'delivery';
  ward: string;
};

export type WasteListing = {
  id: string;
  generatorId: string;
  title: string;
  description: string;
  category: string;
  quantity: string;
  pickupAddress: string;
  imageUrl: string;
  imageHint: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'available' | 'accepted' | 'confirmed';
  co2Reduction: number;
  landfillDiversion: number;
  createdAt: string;
};

export type DeliveryRequest = {
  id: string;
  listingId: string;
  generatorId: string;
  collectorId: string;
  deliveryPartnerId: string;
  wasteType: string;
  quantity: string;
  pickupArea: string;
  dropoffArea: string;
  status: 'new' | 'pickup_scheduled' | 'picked_up' | 'delivered';
};

export type WardStat = {
  ward: string;
  diverted: number;
  total: number;
  recyclingRate: number;
};

export type TimeSeriesDataPoint = {
  date: string;
  'Waste Diverted': number;
};

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};
