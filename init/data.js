const sampleServices = [
    
  {

    title: 'Pipe Leakage Repair',
    category: 'Plumber',
    location: 'Muzaffarnagar',
    price: 300,
    rating: 4.5,
    contact: '9876543210',
    description: 'Quick and reliable pipe leakage repair service for homes.',
    created_At: new Date('2026-01-25T11:56:34.780Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {
    title: 'Bathroom Fitting Installation',
    category: 'Plumber',
    location: 'Meerut',
    price: 1200,
    rating: 4.2,
    contact: '9876501234',
    description: 'Professional bathroom fitting and installation service.',
    created_At: new Date('2026-01-25T11:56:34.782Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {
    
    title: 'Fan Installation & Repair',
    category: 'Electrician',
    location: 'Muzaffarnagar',
    price: 400,
    rating: 4.6,
    contact: '9898989898',
    description: 'Ceiling fan installation and repair with safety assurance.',
    created_At: new Date('2026-01-25T11:56:34.782Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4'
  },
  {
    
    title: 'Home Wiring Fix',
    category: 'Electrician',
    location: 'Delhi',
    price: 700,
    rating: 4.4,
    contact: '9123456789',
    description: 'Complete home wiring troubleshooting and fixing service.',
    created_At: new Date('2026-01-25T11:56:34.783Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4'
  },
  {
    
    title: 'Full Home Cleaning',
    category: 'Cleaning',
    location: 'Noida',
    price: 1500,
    rating: 4.7,
    contact: '9988776655',
    description: 'Deep cleaning service for full home including kitchen and bathroom.',
    created_At: new Date('2026-01-25T11:56:34.783Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {
    
    title: 'Kitchen Deep Cleaning',
    category: 'Cleaning',
    location: 'Ghaziabad',
    price: 700,
    rating: 4.3,
    contact: '9000011111',
    description: 'Oil and grease removal with eco-friendly products.',
    created_At: new Date('2026-01-25T11:56:34.783Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {
    
    title: 'AC Gas Refill',
    category: 'AC Repair',
    location: 'Delhi',
    price: 2200,
    rating: 4.5,
    contact: '9111222333',
    description: 'AC gas refill and cooling performance check.',
    created_At: new Date('2026-01-25T11:56:34.784Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a'
  },
  {
    
    title: 'AC Installation Service',
    category: 'AC Repair',
    location: 'Noida',
    price: 2500,
    rating: 4.6,
    contact: '9222333444',
    description: 'Split and window AC installation by trained technicians.',
    created_At: new Date('2026-01-25T11:56:34.785Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a'
  },
  {

    title: 'Bridal Makeup Service',
    category: 'Beautician',
    location: 'Meerut',
    price: 5000,
    rating: 4.8,
    contact: '9333444555',
    description: 'Professional bridal makeup using premium products.',
    created_At: new Date('2026-01-25T11:56:34.785Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f'
  },
  {
    
    title: 'Haircut & Styling',
    category: 'Beautician',
    location: 'Muzaffarnagar',
    price: 500,
    rating: 4.4,
    contact: '9444555666',
    description: 'Trendy haircut and styling at your home.',
    created_At: new Date('2026-01-25T11:56:34.786Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f'
  },
  {

    title: 'Laptop Repair Service',
    category: 'Technician',
    location: 'Delhi',
    price: 1500,
    rating: 4.5,
    contact: '9001122334',
    description: 'Quick laptop repair and troubleshooting at home.',
    created_At: new Date('2026-01-25T11:56:34.786Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475'
  },
  {
    
    title: 'Smartphone Screen Replacement',
    category: 'Technician',
    location: 'Noida',
    price: 1200,
    rating: 4.6,
    contact: '9001122335',
    description: 'Professional smartphone screen replacement service.',
    created_At: new Date('2026-01-25T11:56:34.786Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475'
  },
  {
    
    title: 'Geyser Repair',
    category: 'Plumber',
    location: 'Ghaziabad',
    price: 600,
    rating: 4.3,
    contact: '9001122336',
    description: 'Geyser repair and maintenance for hot water issues.',
    created_At: new Date('2026-01-25T11:56:34.786Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {
    
    title: 'Sofa Cleaning Service',
    category: 'Cleaning',
    location: 'Delhi',
    price: 800,
    rating: 4.4,
    contact: '9001122337',
    description: 'Professional sofa deep cleaning with eco-friendly products.',
    created_At: new Date('2026-01-25T11:56:34.787Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {

    title: 'Washing Machine Repair',
    category: 'Technician',
    location: 'Noida',
    price: 1000,
    rating: 4.5,
    contact: '9001122338',
    description: 'Quick and reliable washing machine repair service.',
    created_At: new Date('2026-01-25T11:56:34.787Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475'
  },
  {
    
    title: 'Water Tank Cleaning',
    category: 'Cleaning',
    location: 'Meerut',
    price: 500,
    rating: 4.2,
    contact: '9001122339',
    description: 'Thorough water tank cleaning for homes and apartments.',
    created_At: new Date('2026-01-25T11:56:34.787Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },
  {
    
    title: 'Car AC Repair',
    category: 'AC Repair',
    location: 'Delhi',
    price: 2500,
    rating: 4.6,
    contact: '9001122340',
    description: 'Car AC repair and gas refill by certified technicians.',
    created_At: new Date('2026-01-25T11:56:34.787Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a'
  },
  {
    
    title: 'AC Maintenance Service',
    category: 'AC Repair',
    location: 'Noida',
    price: 1500,
    rating: 4.5,
    contact: '9001122341',
    description: 'Routine AC maintenance to improve efficiency and cooling.',
    created_At: new Date('2026-01-25T11:56:34.788Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a'
  },
  {

    title: 'Bridal Hair Styling',
    category: 'Beautician',
    location: 'Ghaziabad',
    price: 4000,
    rating: 4.7,
    contact: '9001122342',
    description: 'Professional bridal hair styling at home.',
    created_At: new Date('2026-01-25T11:56:34.788Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f'
  },
  {

    title: 'Manicure & Pedicure',
    category: 'Beautician',
    location: 'Delhi',
    price: 800,
    rating: 4.3,
    contact: '9001122343',
    description: 'Manicure and pedicure services using premium products.',
    created_At: new Date('2026-01-25T11:56:34.788Z'),
    __v: 0,
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f'
  }
]

module.exports = {data : sampleServices};