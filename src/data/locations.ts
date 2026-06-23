export interface DeliveryArea {
  name: string;
  description: string;
  subAreas: string[];
}

export const DELIVERY_AREAS: DeliveryArea[] = [
  {
    name: 'Kanjirappally',
    description: 'Main town and surrounding areas',
    subAreas: ['Kanjirappally Town', '26 Mile', 'Erumely Road', 'Podimattam', '1st Mile', 'Koovapally', 'Anakkal']
  },
  {
    name: 'Chotty',
    description: 'Town and nearby localities',
    subAreas: ['Chotty Town', 'Parathodu', 'Velichiyani', 'Triveni', 'Mangapara', 'Chittady']
  },
  {
    name: 'Ponkunnam',
    description: 'Town and surrounding localities',
    subAreas: ['Ponkunnam Town', 'Chirakadav', 'KMJ Junction', 'Elamgulam']
  },
  {
    name: 'Mundakayam',
    description: 'Town and surrounding localities',
    subAreas: ['Mundakayam Town', '31st Mile', 'Varikkad', 'Kootickal Road']
  }
];

export const ORDER_CYCLE_INFO = {
  bookingDeadline: 'Saturday 8:00 PM',
  sourcingTime: 'Sunday 5:30 AM',
  deliveryTime: 'Sunday 7:30 AM - 1:00 PM',
  deliveryFee: 0, // Free delivery
  minimumOrder: 250, // Minimum order of Rs 250
  contactNumber: '+919048667052',
  emailAddress: 'orders@fishermanbasket.com',
  address: 'Kanjirappally, Kottayam District, Kerala, India'
};
