export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  type: 'generator' | 'recycler';
  ward: string;
};

export type WasteListing = {
  id: string;
  generatorId: string;
  title: string;
  description: string;
  category: string;
  quantity: string;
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
