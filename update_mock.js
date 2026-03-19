const fs = require('fs');

const files = [
  './index.html',
  './login.html',
  './dashboard.html',
  './listings.html',
  './offer.html'
];

const mockScript = `
<script>
// VERCEL MOCK API
const originalFetch = window.fetch;
window.fetch = async function(url, options) {
  if (typeof url === 'string' && url.startsWith('/api/')) {
    console.log('Mocking request to:', url);
    
    if (url.includes('/api/catalog/brands')) {
      return new Response(JSON.stringify([{brand: 'Audi'}, {brand: 'BMW'}, {brand: 'Mercedes-Benz'}, {brand: 'Porsche'}, {brand: 'Tesla'}, {brand: 'Ford'}]), {status: 200});
    }
    if (url.includes('/api/catalog/models')) {
      return new Response(JSON.stringify([{model: 'M4'}, {model: 'RS6'}, {model: '911'}, {model: 'Model 3'}, {model: 'Mustang GT'}]), {status: 200});
    }
    if (url.includes('/api/listings/hero')) {
      return new Response(JSON.stringify([
        { brand: 'McLaren', model: '720S', price: 1250000, year: 2022, engine_capacity: 4000, image_url: 'https://images.unsplash.com/photo-1614200187524-dc411b872c0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { brand: 'Bentley', model: 'Continental GT', price: 980000, year: 2023, engine_capacity: 6000, image_url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { brand: 'Lamborghini', model: 'Urus', price: 1450000, year: 2021, engine_capacity: 4000, image_url: 'https://images.unsplash.com/photo-1621689725619-2101655b8537?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }
      ]), {status: 200});
    }
    
    const mockListings = [
      { id: 1, brand: 'Audi', model: 'RS6 Avant', price: 520000, year: 2021, engine_capacity: 4000, body_type: 'Kombi', image_url: 'https://images.unsplash.com/photo-1603584173870-7b2310bf3361?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', featured_until: '2099-01-01T00:00:00Z', created_at: '2023-01-01T00:00:00Z', mileage: 45000, fuel_type: 'Benzyna', power: 600, description: 'Perfekcyjny stan, pierwszy właściciel.', phone: '500 100 200' },
      { id: 2, brand: 'BMW', model: 'M4 Comp.', price: 410000, year: 2020, engine_capacity: 3000, body_type: 'Coupe', image_url: 'https://images.unsplash.com/photo-1555215695-3004980adade?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', created_at: '2023-01-01T00:00:00Z', mileage: 32000, fuel_type: 'Benzyna', power: 510, description: 'Salon Polska. Bezwypadkowy.', phone: '600 200 300' },
      { id: 3, brand: 'Tesla', model: 'Model 3', price: 189000, year: 2022, engine_capacity: 0, body_type: 'Sedan', image_url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', created_at: '2023-01-01T00:00:00Z', mileage: 12000, fuel_type: 'Elektryczny', power: 450, description: 'Wersja Long Range.', phone: '700 300 400' },
      { id: 4, brand: 'Ford', model: 'Mustang GT', price: 235000, year: 2019, engine_capacity: 5000, body_type: 'Coupe', image_url: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', created_at: '2023-01-01T00:00:00Z', mileage: 88000, fuel_type: 'Benzyna', power: 450, description: 'Piękne brzmienie V8.', phone: '800 400 500' },
      { id: 5, brand: 'Porsche', model: '911 Carrera', price: 650000, year: 2021, engine_capacity: 3000, body_type: 'Coupe', image_url: 'https://images.unsplash.com/photo-1503376760367-1594d232c918?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', created_at: '2023-02-01T00:00:00Z', mileage: 15000, fuel_type: 'Benzyna', power: 385, description: 'Klasyk. Niezawodny i szybki.', phone: '900 500 600' },
      { id: 6, brand: 'Mercedes-Benz', model: 'G63 AMG', price: 950000, year: 2022, engine_capacity: 4000, body_type: 'SUV', image_url: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', created_at: '2023-03-01T00:00:00Z', mileage: 25000, fuel_type: 'Benzyna', power: 585, description: 'Gelenda, absolutny top.', phone: '500 600 700' }
    ];

    if (url.includes('/api/favorites')) {
      if (options && options.method === 'POST') return new Response(JSON.stringify({ message: "Dodano" }), {status: 200});
      if (options && options.method === 'DELETE') return new Response(JSON.stringify({ message: "Usunięto" }), {status: 200});
      // Zwracamy kilka pokazowych aut do ulubionych
      return new Response(JSON.stringify([mockListings[1], mockListings[4], mockListings[5]]), {status: 200});
    }

    const matchId = url.match(/\/api\/listings\/(\\d+)/);
    if (matchId && !url.includes('search') && !url.includes('featured') && !url.includes('hero')) {
      const id = parseInt(matchId[1], 10);
      const listing = mockListings.find(l => l.id === id);
      if (listing) {
        return new Response(JSON.stringify(listing), {status: 200});
      } else {
        return new Response(JSON.stringify({ message: 'Not found' }), {status: 404});
      }
    }

    if (url.includes('/api/listings/featured') || url.includes('/api/listings/search') || url.includes('/api/listings') || url.includes('/api/user/listings')) {
      return new Response(JSON.stringify(mockListings), {status: 200});
    }
    if (url.includes('/api/chat')) {
      return new Response(JSON.stringify({ text: "Witaj! Jestem wirtualnym doradcą (wersja demonstracyjna). W czym mogę pomóc?" }), {status: 200});
    }
    
    return new Response(JSON.stringify({ message: "Mock success" }), {status: 200});
  }
  return originalFetch(url, options);
};
localStorage.setItem('rk_token', 'mock_token_for_demo');
</script>
`;

for (const f of files) {
  let c = fs.readFileSync(f, 'utf8');
  const start = c.indexOf('<script>\n// VERCEL MOCK API');
  const end = c.indexOf('</script>\n</head>', start);
  
  if (start > -1 && end > -1) {
    c = c.substring(0, start) + mockScript + c.substring(end + 9); // +9 for </script> length
    fs.writeFileSync(f, c);
  }
}
console.log('Mock updated for offer details');
