export const seedTourists = [
  { fullName: 'Maria Santos', email: 'maria.santos@email.com', password: 'MySecret123' },
  { fullName: 'Pedro Reyes', email: 'pedro.reyes@email.com', password: 'Pedro12345' },
  { fullName: 'Ana Cruz', email: 'ana.cruz@email.com', password: 'AnaCruz123' },
];

export const seedCategories = [
  { categoryName: 'Beaches', categoryDescription: 'White sand beaches, coves, and island getaways.' },
  { categoryName: 'Nature and Parks', categoryDescription: 'Mountains, hills, falls, volcanoes, and natural parks.' },
  { categoryName: 'Historical Sites', categoryDescription: 'Museums, churches, forts, and heritage sites.' },
];

export const seedDestinations = [
  {
    destinationName: 'Chocolate Hills',
    description: 'Famous cone-shaped hills in Bohol that turn brown during the dry season.',
    address: 'Carmen, Bohol',
    latitude: 9.8299,
    longitude: 124.1397,
    category: 'Nature and Parks',
  },
  {
    destinationName: 'Taal Volcano',
    description: 'A small active volcano sitting inside a lake.',
    address: 'Talisay, Batangas',
    latitude: 14.0113,
    longitude: 120.998,
    category: 'Nature and Parks',
  },
  {
    destinationName: 'Mayon Volcano',
    description: 'An active volcano known for its near-perfect cone shape.',
    address: 'Legazpi City, Albay',
    latitude: 13.2548,
    longitude: 123.6861,
    category: 'Nature and Parks',
  },
  {
    destinationName: 'Hundred Islands',
    description: 'A group of 124 islands and islets in Pangasinan.',
    address: 'Alaminos, Pangasinan',
    latitude: 16.2,
    longitude: 119.95,
    category: 'Beaches',
  },
  {
    destinationName: 'White Beach Boracay',
    description: 'A four-kilometer stretch of powdery white sand.',
    address: 'Malay, Aklan',
    latitude: 11.9674,
    longitude: 121.9248,
    category: 'Beaches',
  },
  {
    destinationName: 'El Nido',
    description: 'Limestone cliffs, lagoons, and island-hopping tours.',
    address: 'El Nido, Palawan',
    latitude: 11.1956,
    longitude: 119.4075,
    category: 'Beaches',
  },
  {
    destinationName: 'Intramuros',
    description: 'The historic walled city of Manila from the Spanish era.',
    address: 'Intramuros, Manila',
    latitude: 14.5896,
    longitude: 120.9747,
    category: 'Historical Sites',
  },
  {
    destinationName: 'Fort Santiago',
    description: 'A Spanish-era citadel where Jose Rizal was imprisoned.',
    address: 'Intramuros, Manila',
    latitude: 14.5953,
    longitude: 120.97,
    category: 'Historical Sites',
  },
  {
    destinationName: 'Rizal Park',
    description: 'A large urban park and home of the Rizal Monument.',
    address: 'Ermita, Manila',
    latitude: 14.5826,
    longitude: 120.9787,
    category: 'Historical Sites',
  },
];

export const seedReviews = [
  { email: 'maria.santos@email.com', destination: 'Chocolate Hills', rating: 5, comment: 'Beautiful view!' },
  { email: 'pedro.reyes@email.com', destination: 'Chocolate Hills', rating: 4, comment: 'Many stairs but worth it.' },
  { email: 'ana.cruz@email.com', destination: 'White Beach Boracay', rating: 5, comment: 'Clear water and great sunset.' },
  { email: 'maria.santos@email.com', destination: 'Intramuros', rating: 4, comment: 'Great place for a walking tour.' },
  { email: 'pedro.reyes@email.com', destination: 'Taal Volcano', rating: 3, comment: 'Nice view, but very hot at noon.' },
];

export const seedFavorites = [
  { email: 'maria.santos@email.com', destination: 'Chocolate Hills' },
  { email: 'maria.santos@email.com', destination: 'El Nido' },
  { email: 'pedro.reyes@email.com', destination: 'Hundred Islands' },
  { email: 'ana.cruz@email.com', destination: 'White Beach Boracay' },
];
