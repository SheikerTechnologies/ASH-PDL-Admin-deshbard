/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Lakeside Majestic Towers',
    slug: 'lakeside-majestic-towers',
    projectCode: 'LMT-404',
    status: 'Ongoing',
    shortDescription: 'Premium lakeside luxury apartments with panoramic views of the skyline, complete with modern amenities.',
    description: 'Lakeside Majestic Towers redefines urban living with standard-setting sophistication. Strategically positioned overlooking the pristine waters of the central lake, this high-rise structure is a sanctuary of comfort and efficiency. It features modern architectural geometry, robust safety systems, and meticulously planned layouts designed to optimize natural ventilation and daylighting.',
    location: {
      country: 'Bangladesh',
      city: 'Dhaka',
      area: 'Gulshan',
      sector: 'Sector 2',
      road: 'Road 11',
      address: 'House 45, Road 11, Gulshan 2, Dhaka 1212'
    },
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    overview: {
      size: {
        min: 1650,
        max: 2450,
        unit: 'sqft'
      },
      bedrooms: {
        min: 3,
        max: 4
      },
      bathrooms: {
        min: 3,
        max: 4
      },
      totalUnits: 48,
      availableUnits: 12
    },
    projectInfo: {
      completionDate: '2027-12-31',
      developer: 'Apex Holdings Ltd',
      landArea: '12 Katha',
      buildingHeight: 'G+14',
      totalFloors: 15,
      parking: '1 Car space per unit',
      generator: 'Full auto-synchronized generator backup',
      lift: '2 High-speed Passenger Lifts',
      rajukApproved: true
    },
    features: [
      'Infinity Pool',
      'Rooftop BBQ & Lounge',
      'State-of-the-art Gym',
      '24/7 CCTV Surveillance',
      'Double-height Entrance Lobby',
      'Rainwater Harvesting'
    ],
    floorPlans: [
      {
        id: 'fp-1-1',
        title: 'Premium Suite Type A',
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
        size: 2450,
        bedrooms: 4,
        bathrooms: 4,
        balcony: 3,
        price: 32000000,
        status: 'Available'
      },
      {
        id: 'fp-1-2',
        title: 'Executive Suite Type B',
        image: 'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=800&q=80',
        size: 1650,
        bedrooms: 3,
        bathrooms: 3,
        balcony: 2,
        price: 21500000,
        status: 'Reserved'
      }
    ],
    pricing: {
      startingPrice: 21500000,
      maxPrice: 32000000,
      bookingMoney: 2000000,
      installmentAvailable: true,
      installmentDuration: '36 Months'
    },
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-07-08T18:30:00.000Z'
  },
  {
    id: 'proj-2',
    title: 'The Oasis Villas',
    slug: 'the-oasis-villas',
    projectCode: 'TOV-901',
    status: 'Upcoming',
    shortDescription: 'Exclusive gated community of contemporary townhomes built with eco-friendly concepts and smart automation.',
    description: 'The Oasis Villas offer an escape from the frantic pace of modern life into a tranquil, secure sanctuary. Comprising 16 custom-designed sustainable townhouses, each residence combines structural elegance with modern wellness technology. High ceilings, solar panel integration, greywater filtration systems, and bespoke interior finishes highlight our dedication to premium smart luxury.',
    location: {
      country: 'Bangladesh',
      city: 'Dhaka',
      area: 'Uttara',
      sector: 'Sector 15',
      road: 'Road 3B',
      address: 'Plot 23-27, Road 3B, Sector 15, Uttara, Dhaka'
    },
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    ],
    overview: {
      size: {
        min: 3200,
        max: 4500,
        unit: 'sqft'
      },
      bedrooms: {
        min: 4,
        max: 5
      },
      bathrooms: {
        min: 4,
        max: 5
      },
      totalUnits: 16,
      availableUnits: 9
    },
    projectInfo: {
      completionDate: '2029-06-30',
      developer: 'Greenland Properties',
      landArea: '22 Katha',
      buildingHeight: 'G+3',
      totalFloors: 4,
      parking: '2 Private garages per townhouse',
      generator: 'Dual Solar-hybrid backup system',
      lift: 'Private Hydraulic Elevator (Optional)',
      rajukApproved: true
    },
    features: [
      'Private Backyard Garden',
      'Smart Home Automation',
      'Solar Panel Array',
      'Electric Vehicle (EV) Chargers',
      'Community Clubhouse & Playground',
      'Water Purifier System'
    ],
    floorPlans: [
      {
        id: 'fp-2-1',
        title: 'Grand Oasis Villa',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
        size: 4500,
        bedrooms: 5,
        bathrooms: 5,
        balcony: 4,
        price: 58000000,
        status: 'Available'
      },
      {
        id: 'fp-2-2',
        title: 'Standard Oasis Villa',
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
        size: 3200,
        bedrooms: 4,
        bathrooms: 4,
        balcony: 3,
        price: 43000000,
        status: 'Available'
      }
    ],
    pricing: {
      startingPrice: 43000000,
      maxPrice: 58000000,
      bookingMoney: 5000000,
      installmentAvailable: true,
      installmentDuration: '48 Months'
    },
    createdAt: '2026-03-10T14:20:00.000Z',
    updatedAt: '2026-06-01T09:15:00.000Z'
  },
  {
    id: 'proj-3',
    title: 'Skyline Grand Commercial',
    slug: 'skyline-grand-commercial',
    projectCode: 'SGC-88',
    status: 'Completed',
    shortDescription: 'Signature corporate tower equipped with smart building tech, retail spaces, and corporate office layouts.',
    description: 'Skyline Grand Commercial stands as a monument to commercial excellence in the central business district. Designed by award-winning architectural groups, it provides grade-A commercial office space, premium retail floors, high-end fine dining sectors, and 4 subterranean parking levels. The structure boasts a triple-glazed heat reflective glass facade, smart central HVAC, and high safety standards.',
    location: {
      country: 'Bangladesh',
      city: 'Dhaka',
      area: 'Banani',
      sector: 'Kamal Ataturk',
      road: 'Road 27',
      address: 'Plot 88, Kamal Ataturk Avenue, Banani, Dhaka'
    },
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80'
    ],
    overview: {
      size: {
        min: 2100,
        max: 8400,
        unit: 'sqft'
      },
      bedrooms: {
        min: 0,
        max: 0
      },
      bathrooms: {
        min: 4,
        max: 12
      },
      totalUnits: 64,
      availableUnits: 3
    },
    projectInfo: {
      completionDate: '2025-11-01',
      developer: 'Vanguard Realty',
      landArea: '18 Katha',
      buildingHeight: '220 ft',
      totalFloors: 22,
      parking: '4 Basement levels (150 cars total)',
      generator: '1000 kVA Caterpillar Synchronized Generators',
      lift: '4 High-speed Otis Passenger Lifts & 1 Cargo Lift',
      rajukApproved: true
    },
    features: [
      'Double-glazed Heat Reflective Glass Facade',
      'Central VRF Air Conditioning',
      'Advanced Fire Fighting & Sprinkler System',
      'Command Center with 24/7 Security Controls',
      'Conference Center & Shared Boardrooms',
      'Fibre-Optic High-Speed Internet backbone'
    ],
    floorPlans: [
      {
        id: 'fp-3-1',
        title: 'Full Corporate Floor Plan',
        image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
        size: 8400,
        bedrooms: 0,
        bathrooms: 8,
        balcony: 2,
        price: 184800000,
        status: 'Sold'
      },
      {
        id: 'fp-3-2',
        title: 'Executive Half Floor Wing',
        image: 'https://images.unsplash.com/photo-1531971589569-0d93700fd00f?auto=format&fit=crop&w=800&q=80',
        size: 4200,
        bedrooms: 0,
        bathrooms: 4,
        balcony: 1,
        price: 92400000,
        status: 'Available'
      }
    ],
    pricing: {
      startingPrice: 46200000,
      maxPrice: 184800000,
      bookingMoney: 10000000,
      installmentAvailable: false,
      installmentDuration: 'N/A'
    },
    createdAt: '2024-05-20T08:00:00.000Z',
    updatedAt: '2026-07-01T15:20:00.000Z'
  },
  {
    id: 'proj-4',
    title: 'Duplex Haven Estates',
    slug: 'duplex-haven-estates',
    projectCode: 'DHE-777',
    status: 'Completed',
    shortDescription: 'Splendid family duplexes with double-height lounges, open kitchens, and individual plunge pools.',
    description: 'Duplex Haven Estates provides an unparalleled community of standalone duplex structures designed around a shared natural woodland park. Every duplex home is crafted to prioritize maximum individual privacy while enabling a rich community lifestyle. Standard features include Italian marble floorings, dual kitchens, internal security lockouts, and personal landscaped pools.',
    location: {
      country: 'Bangladesh',
      city: 'Dhaka',
      area: 'Boshundhara',
      sector: 'Block I',
      road: 'Road 5',
      address: 'Plot 777-781, Road 5, Block I, Boshundhara R/A, Dhaka'
    },
    coverImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80'
    ],
    overview: {
      size: {
        min: 3600,
        max: 5200,
        unit: 'sqft'
      },
      bedrooms: {
        min: 4,
        max: 5
      },
      bathrooms: {
        min: 5,
        max: 6
      },
      totalUnits: 8,
      availableUnits: 2
    },
    projectInfo: {
      completionDate: '2026-04-15',
      developer: 'Apex Holdings Ltd',
      landArea: '30 Katha',
      buildingHeight: 'G+2',
      totalFloors: 3,
      parking: '3 covered carports per duplex',
      generator: 'Standard Soundproof diesel generator backup',
      lift: 'Private elevator available in select designs',
      rajukApproved: true
    },
    features: [
      'Private Plunge Pool',
      'Double-height Family Lounge',
      'Dual Kitchens (Wet & Dry)',
      'Home Cinema/Media Room',
      'Underground Water Reservoir',
      'Professional Landscaped Garden'
    ],
    floorPlans: [
      {
        id: 'fp-4-1',
        title: 'Royal Duplex (East Facing)',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        size: 5200,
        bedrooms: 5,
        bathrooms: 6,
        balcony: 5,
        price: 72000000,
        status: 'Available'
      }
    ],
    pricing: {
      startingPrice: 52000000,
      maxPrice: 72000000,
      bookingMoney: 6000000,
      installmentAvailable: true,
      installmentDuration: '24 Months'
    },
    createdAt: '2025-02-12T11:45:00.000Z',
    updatedAt: '2026-07-09T10:10:00.000Z'
  }
];

export const SECRET_KEY_REQUIRED = 'admin-secret-2026';
export const DEFAULT_ADMIN_EMAIL = 'admin@example.com';
export const DEFAULT_ADMIN_PASSWORD = 'admin';
