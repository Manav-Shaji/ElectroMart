const products = [
  {
    "id": 1,
    "name": "Apple iPhone 15",
    "brand": "Apple",
    "category": "Mobile",
    "price": 69900,
    "rating": 4.7,
    "stock": 12,
    "description": "Smartphone with advanced camera and performance.",
    "image": "/device-photos/device-1.webp",
    "imageAlt": "Apple iPhone 15"
  },
  {
    "id": 2,
    "name": "Samsung Galaxy S24",
    "brand": "Samsung",
    "category": "Mobile",
    "price": 64999,
    "rating": 4.6,
    "stock": 8,
    "description": "Android smartphone with a vivid display and powerful features.",
    "image": "/device-photos/device-2.webp",
    "imageAlt": "Samsung Galaxy S24"
  },
  {
    "id": 3,
    "name": "OnePlus 12",
    "brand": "OnePlus",
    "category": "Mobile",
    "price": 59999,
    "rating": 4.5,
    "stock": 10,
    "description": "Fast and versatile smartphone with a high-quality display.",
    "image": "/device-photos/device-3.webp",
    "imageAlt": "OnePlus 12"
  },
  {
    "id": 4,
    "name": "Google Pixel 8",
    "brand": "Google",
    "category": "Mobile",
    "price": 69999,
    "rating": 4.6,
    "stock": 5,
    "description": "Smartphone featuring a clean interface and excellent photography.",
    "image": "/device-photos/device-4.webp",
    "imageAlt": "Google Pixel 8"
  },
  {
    "id": 5,
    "name": "iPad Air",
    "brand": "Apple",
    "category": "Tablet",
    "price": 59900,
    "rating": 4.5,
    "stock": 7,
    "description": "Lightweight tablet for work, study and entertainment.",
    "image": "/device-photos/device-5.webp",
    "imageAlt": "iPad Air",
    "imageIsRepresentative": true
  },
  {
    "id": 6,
    "name": "Samsung Galaxy Tab S9",
    "brand": "Samsung",
    "category": "Tablet",
    "price": 54999,
    "rating": 4.4,
    "stock": 6,
    "description": "Tablet with a premium display and multitasking features.",
    "image": "/device-photos/device-6.webp",
    "imageAlt": "Samsung Galaxy Tab S9"
  },
  {
    "id": 7,
    "name": "MacBook Air M3",
    "brand": "Apple",
    "category": "Laptop",
    "isFeatured": true,
    "price": 114900,
    "rating": 4.8,
    "stock": 4,
    "description": "Thin and lightweight laptop for productivity.",
    "image": "/device-photos/device-7.webp",
    "imageAlt": "MacBook Air M3"
  },
  {
    "id": 8,
    "name": "Dell XPS 13",
    "brand": "Dell",
    "category": "Laptop",
    "price": 99990,
    "rating": 4.6,
    "stock": 5,
    "description": "Compact laptop with premium design and performance.",
    "image": "/device-photos/device-8.webp",
    "imageAlt": "Dell XPS 13",
    "imageIsRepresentative": true
  },
  {
    "id": 9,
    "name": "HP Pavilion 15",
    "brand": "HP",
    "category": "Laptop",
    "price": 64990,
    "rating": 4.3,
    "stock": 9,
    "description": "Everyday laptop for students and office work.",
    "image": "/device-photos/device-9.webp",
    "imageAlt": "HP Pavilion 15",
    "imageIsRepresentative": true
  },
  {
    "id": 10,
    "name": "Lenovo IdeaPad Slim 5",
    "brand": "Lenovo",
    "category": "Laptop",
    "price": 72990,
    "rating": 4.4,
    "stock": 3,
    "description": "Slim laptop with reliable performance for everyday tasks.",
    "image": "/device-photos/device-10.webp",
    "imageAlt": "Lenovo IdeaPad Slim 5",
    "imageIsRepresentative": true
  },
  {
    "id": 11,
    "name": "Sony WH-1000XM5",
    "brand": "Sony",
    "category": "Headphones",
    "price": 29990,
    "rating": 4.8,
    "stock": 11,
    "description": "Wireless headphones with active noise cancellation.",
    "image": "/device-photos/device-11.webp",
    "imageAlt": "Sony WH-1000XM5"
  },
  {
    "id": 12,
    "name": "Apple AirPods Pro",
    "brand": "Apple",
    "category": "Headphones",
    "price": 24900,
    "rating": 4.7,
    "stock": 15,
    "description": "Wireless earbuds with noise cancellation and immersive audio.",
    "image": "/device-photos/device-12.webp",
    "imageAlt": "Apple AirPods Pro"
  },
  {
    "id": 13,
    "name": "JBL Tune 770NC",
    "brand": "JBL",
    "category": "Headphones",
    "price": 7999,
    "rating": 4.4,
    "stock": 14,
    "description": "Wireless headphones with noise cancelling features.",
    "image": "/device-photos/device-13.webp",
    "imageAlt": "JBL Tune 770NC"
  },
  {
    "id": 14,
    "name": "Logitech MX Master 3S",
    "brand": "Logitech",
    "category": "Accessories",
    "price": 9995,
    "rating": 4.7,
    "stock": 20,
    "description": "Ergonomic wireless mouse for productivity.",
    "image": "/device-photos/device-14.webp",
    "imageAlt": "Logitech MX Master 3S"
  },
  {
    "id": 15,
    "name": "Keychron K2 Keyboard",
    "brand": "Keychron",
    "category": "Accessories",
    "price": 8999,
    "rating": 4.5,
    "stock": 10,
    "description": "Compact mechanical keyboard for typing and gaming.",
    "image": "/device-photos/device-15.webp",
    "imageAlt": "Keychron K2 Keyboard",
    "imageIsRepresentative": true
  },
  {
    "id": 16,
    "name": "Samsung 27-inch Monitor",
    "brand": "Samsung",
    "category": "Monitor",
    "price": 18999,
    "rating": 4.4,
    "stock": 6,
    "description": "Full HD monitor for office and home setups.",
    "image": "/device-photos/device-16.webp",
    "imageAlt": "Samsung 27-inch Monitor",
    "imageIsRepresentative": true
  },
  {
    "id": 17,
    "name": "LG UltraWide Monitor",
    "brand": "LG",
    "category": "Monitor",
    "price": 32999,
    "rating": 4.6,
    "stock": 4,
    "description": "Wide monitor designed for multitasking and productivity.",
    "image": "/device-photos/device-17.webp",
    "imageAlt": "LG UltraWide Monitor",
    "imageIsRepresentative": true
  },
  {
    "id": 18,
    "name": "Canon EOS 6D",
    "brand": "Canon",
    "category": "Camera",
    "price": 67999,
    "rating": 4.5,
    "stock": 3,
    "description": "Full-frame DSLR camera for detailed photography and video.",
    "image": "/device-photos/device-18.webp",
    "imageAlt": "Canon EOS 6D"
  },
  {
    "id": 19,
    "name": "GoPro Hero 12",
    "brand": "GoPro",
    "category": "Camera",
    "price": 39999,
    "rating": 4.5,
    "stock": 5,
    "description": "Action camera for capturing adventures and videos.",
    "image": "/device-photos/device-19.webp",
    "imageAlt": "GoPro Hero 12"
  },
  {
    "id": 20,
    "name": "Apple Watch Series 9",
    "brand": "Apple",
    "category": "Wearable",
    "price": 41900,
    "rating": 4.6,
    "stock": 8,
    "description": "Smartwatch with health, fitness and notification features.",
    "image": "/device-photos/device-20.webp",
    "imageAlt": "Apple Watch Series 9"
  }
];

// Refresh only unchanged starter photos, preserving custom images and saved product data.
const previousImageUrls = {
  "1": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
  "2": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
  "3": "https://images.unsplash.com/photo-1544866092-1935c5ef2a8f?w=500",
  "4": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Google_Pixel_8_Rose_rear.jpg/500px-Google_Pixel_8_Rose_rear.jpg",
  "5": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  "6": "https://images.unsplash.com/photo-1766241632392-1c84994a5e62?w=500",
  "7": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
  "8": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  "9": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  "10": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  "11": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  "12": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
  "13": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  "14": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
  "15": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
  "16": "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=500",
  "17": "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=500",
  "18": "https://images.unsplash.com/photo-1677246004505-3d73eac736cc?w=500",
  "19": "https://images.unsplash.com/photo-1571190144364-1da84d9ca448?w=500",
  "20": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
};

export function refreshStarterImage(product) {
  const starter = products.find(item => item.id === product.id && item.name === product.name);
  const stillUsesOldPhoto = product.image === previousImageUrls[product.id];
  if (!starter || !stillUsesOldPhoto) {
    return product;
  }
  const updated = { ...product, image: starter.image, imageAlt: starter.imageAlt };
  delete updated.imageCredit;
  delete updated.imageIsRepresentative;
  if (starter.imageIsRepresentative) updated.imageIsRepresentative = true;
  return updated;
}

export default products;
