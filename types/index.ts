export interface Property {
  id: string;
  operationType: 'Venta' | 'Alquiler';
  zone: string;
  price: number;
  currency: 'USD';
  title: string;
  beds: number;
  baths: number;
  imageUrl: string;
  features: string[];
}
