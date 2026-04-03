// app/data/products.ts
export type Product = {
    id: number;
    slug: string;
    name: string;
    category: string;
    price: number;
    oldPrice?: number;
    rating: number;
    reviewsCount: number;
    inStock: boolean;
    description: string;
    specifications: Record<string, string | number>;
    images: string[];
    variants?: {
      color?: string[];
      size?: string[];
    };
    tags: string[];
    brand: string;
  };
  
  export const products: Product[] = [
    {
      id: 1,
      slug: "wireless-headphones-sony",
      name: "Sony WH-1000XM5",
      category: "Наушники",
      price: 29990,
      oldPrice: 34990,
      rating: 4.8,
      reviewsCount: 1243,
      inStock: true,
      description: "Флагманские беспроводные наушники с лучшим шумоподавлением в мире.",
      specifications: {
        "Тип": "Накладные",
        "Bluetooth": "5.2",
        "Время работы": "30 часов",
        "Вес": "250 г",
      },
      images: ["/images/headphones1.jpg", "/images/headphones2.jpg", "/images/headphones3.jpg"],
      variants: {
        color: ["Черный", "Серебристый", "Синий"],
      },
      tags: ["шумоподавление", "премиум"],
      brand: "Sony",
    },
    {
      id: 2,
      slug: "macbook-pro-16",
      name: "MacBook Pro 16\" M3 Pro",
      category: "Ноутбуки",
      price: 249990,
      rating: 4.9,
      reviewsCount: 892,
      inStock: true,
      description: "Мощный ноутбук для профессионалов с чипом M3 Pro.",
      specifications: {
        "Процессор": "Apple M3 Pro",
        "ОЗУ": "18 ГБ",
        "SSD": "512 ГБ",
        "Экран": "16.2\" Liquid Retina XDR",
      },
      images: ["/images/macbook1.jpg", "/images/macbook2.jpg"],
      tags: ["apple", "профессиональный"],
      brand: "Apple",
    },
    {
      id: 3,
      slug: "smartphone-samsung-s25",
      name: "Samsung Galaxy S25 Ultra",
      category: "Смартфоны",
      price: 89990,
      oldPrice: 99990,
      rating: 4.7,
      reviewsCount: 2156,
      inStock: false,
      description: "Флагманский смартфон с лучшей камерой и стилусом.",
      specifications: {
        "Экран": "6.8\" Dynamic AMOLED 2X",
        "Камера": "200 МП",
        "Память": "12/256 ГБ",
        "Батарея": "5000 мАч",
      },
      images: ["/images/s25.jpg"],
      variants: {
        color: ["Титановый черный", "Титановый серый", "Титановый фиолетовый"],
      },
      tags: ["флагман", "камера"],
      brand: "Samsung",
    },
    // Добавляй сюда сколько угодно товаров...
  ];
  
  export const categories = ["Все", "Ноутбуки", "Смартфоны", "Наушники"];