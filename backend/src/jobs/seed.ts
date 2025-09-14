import mongoose from 'mongoose';
import { config } from '@/config';
import { User } from '@/models/User';
import { Product } from '@/models/Product';
import { logger } from '@/utils/logger';

const sampleProducts = [
  // Electronics - Smartphones
  {
    name: 'iPhone 15 Pro Max',
    description: 'The most advanced iPhone ever with titanium design, A17 Pro chip, and pro camera system. Features a 6.7-inch Super Retina XDR display with ProMotion technology.',
    price: 1199.99,
    originalPrice: 1299.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
    ],
    stockQuantity: 50,
    rating: 4.8,
    reviewCount: 1247,
    tags: ['smartphone', 'apple', 'premium', 'camera'],
    specifications: {
      'Display': '6.7-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Storage': '256GB',
      'Camera': '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
      'Battery': 'Up to 29 hours video playback'
    }
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Revolutionary Galaxy AI features, S Pen precision, and pro-grade camera with 200MP resolution. Built with titanium for ultimate durability.',
    price: 1299.99,
    originalPrice: 1399.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500'
    ],
    stockQuantity: 35,
    rating: 4.7,
    reviewCount: 892,
    tags: ['smartphone', 'samsung', 'android', 's-pen', 'camera'],
    specifications: {
      'Display': '6.8-inch Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 3',
      'Storage': '256GB',
      'Camera': '200MP Main + 50MP Periscope Telephoto + 12MP Ultra Wide',
      'Battery': '5000mAh with 45W fast charging'
    }
  },
  {
    name: 'Google Pixel 8 Pro',
    description: 'The most helpful Pixel yet, with Google AI built right in. Magic Eraser, Best Take, and incredible computational photography.',
    price: 999.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500'
    ],
    stockQuantity: 40,
    rating: 4.6,
    reviewCount: 654,
    tags: ['smartphone', 'google', 'android', 'ai', 'photography'],
    specifications: {
      'Display': '6.7-inch LTPO OLED',
      'Processor': 'Google Tensor G3',
      'Storage': '128GB',
      'Camera': '50MP Main + 48MP Ultra Wide + 48MP Telephoto',
      'Battery': '5050mAh with 30W fast charging'
    }
  },

  // Electronics - Laptops
  {
    name: 'MacBook Air M3',
    description: 'Supercharged by the M3 chip, the redesigned MacBook Air is more portable than ever and delivers exceptional performance with all-day battery life.',
    price: 1099.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    ],
    stockQuantity: 30,
    rating: 4.9,
    reviewCount: 892,
    tags: ['laptop', 'apple', 'productivity', 'portable'],
    specifications: {
      'Chip': 'Apple M3',
      'Display': '13.6-inch Liquid Retina',
      'Memory': '8GB unified memory',
      'Storage': '256GB SSD',
      'Battery': 'Up to 18 hours'
    }
  },
  {
    name: 'Dell XPS 13 Plus',
    description: 'Premium ultrabook with InfinityEdge display, 12th Gen Intel processors, and innovative haptic touchpad. Perfect for professionals.',
    price: 1299.99,
    originalPrice: 1499.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500'
    ],
    stockQuantity: 25,
    rating: 4.5,
    reviewCount: 456,
    tags: ['laptop', 'dell', 'ultrabook', 'business', 'premium'],
    specifications: {
      'Processor': 'Intel Core i7-1360P',
      'Display': '13.4-inch OLED 3.5K',
      'Memory': '16GB LPDDR5',
      'Storage': '512GB SSD',
      'Battery': 'Up to 12 hours'
    }
  },
  {
    name: 'ASUS ROG Zephyrus G14',
    description: 'Powerful gaming laptop with AMD Ryzen 9 processor and NVIDIA RTX 4070. Compact design with exceptional performance for gaming and content creation.',
    price: 1599.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500'
    ],
    stockQuantity: 20,
    rating: 4.7,
    reviewCount: 723,
    tags: ['laptop', 'gaming', 'asus', 'ryzen', 'rtx'],
    specifications: {
      'Processor': 'AMD Ryzen 9 7940HS',
      'Display': '14-inch QHD+ 165Hz',
      'Graphics': 'NVIDIA RTX 4070',
      'Memory': '16GB DDR5',
      'Storage': '1TB SSD'
    }
  },

  // Fashion - Men's Clothing
  {
    name: 'Premium Cotton T-Shirt',
    description: 'Soft, breathable 100% organic cotton t-shirt with a comfortable fit. Perfect for everyday wear with sustainable materials.',
    price: 29.99,
    originalPrice: 39.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
      'https://images.unsplash.com/photo-1583743814966-8936f37f3823?w=500'
    ],
    stockQuantity: 100,
    rating: 4.4,
    reviewCount: 234,
    tags: ['t-shirt', 'cotton', 'casual', 'organic', 'mens'],
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine washable',
      'Sizes': 'XS-XXL available'
    }
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Classic slim-fit jeans made from premium denim with stretch for comfort. Versatile style that works for casual and smart-casual occasions.',
    price: 79.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500'
    ],
    stockQuantity: 75,
    rating: 4.3,
    reviewCount: 456,
    tags: ['jeans', 'denim', 'slim-fit', 'casual', 'mens'],
    specifications: {
      'Material': '98% Cotton, 2% Elastane',
      'Fit': 'Slim',
      'Wash': 'Dark indigo',
      'Sizes': '28-38 waist'
    }
  },
  {
    name: 'Wool Blend Sweater',
    description: 'Cozy wool blend sweater with ribbed texture. Perfect for layering during cooler weather with a timeless design.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500'
    ],
    stockQuantity: 45,
    rating: 4.6,
    reviewCount: 189,
    tags: ['sweater', 'wool', 'winter', 'layering', 'mens'],
    specifications: {
      'Material': '70% Wool, 30% Acrylic',
      'Fit': 'Regular',
      'Care': 'Hand wash recommended',
      'Sizes': 'S-XL available'
    }
  },

  // Fashion - Women's Clothing
  {
    name: 'Floral Summer Dress',
    description: 'Elegant floral print dress perfect for summer occasions. Lightweight fabric with a flattering A-line silhouette.',
    price: 69.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
      'https://images.unsplash.com/photo-1566479179817-c2e1b4c5b7e4?w=500'
    ],
    stockQuantity: 60,
    rating: 4.5,
    reviewCount: 312,
    tags: ['dress', 'floral', 'summer', 'feminine', 'womens'],
    specifications: {
      'Material': '100% Viscose',
      'Length': 'Midi',
      'Fit': 'A-line',
      'Sizes': 'XS-XL available'
    }
  },
  {
    name: 'High-Waisted Yoga Leggings',
    description: 'Ultra-soft, high-performance leggings with four-way stretch. Perfect for yoga, workouts, or casual wear.',
    price: 49.99,
    originalPrice: 69.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d2b2b3d2c8c8?w=500',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?w=500'
    ],
    stockQuantity: 80,
    rating: 4.7,
    reviewCount: 567,
    tags: ['leggings', 'yoga', 'activewear', 'high-waisted', 'womens'],
    specifications: {
      'Material': '77% Polyester, 23% Elastane',
      'Fit': 'High-waisted',
      'Features': 'Moisture-wicking, Four-way stretch',
      'Sizes': 'XS-XXL available'
    }
  },

  // Home & Garden
  {
    name: 'Ceramic Plant Pot Set',
    description: 'Beautiful set of 3 ceramic plant pots with drainage holes. Modern minimalist design perfect for indoor plants.',
    price: 34.99,
    category: 'home',
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500'
    ],
    stockQuantity: 90,
    rating: 4.4,
    reviewCount: 145,
    tags: ['plant-pot', 'ceramic', 'home-decor', 'gardening', 'set'],
    specifications: {
      'Material': 'High-quality ceramic',
      'Sizes': 'Small (4"), Medium (6"), Large (8")',
      'Features': 'Drainage holes, Saucers included',
      'Style': 'Modern minimalist'
    }
  },
  {
    name: 'Memory Foam Pillow',
    description: 'Contoured memory foam pillow designed for optimal neck and spine alignment. Hypoallergenic with breathable bamboo cover.',
    price: 59.99,
    originalPrice: 79.99,
    category: 'home',
    images: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500'
    ],
    stockQuantity: 55,
    rating: 4.6,
    reviewCount: 423,
    tags: ['pillow', 'memory-foam', 'sleep', 'comfort', 'hypoallergenic'],
    specifications: {
      'Material': 'Memory foam with bamboo cover',
      'Size': 'Standard (20" x 26")',
      'Features': 'Contoured design, Hypoallergenic',
      'Care': 'Removable, washable cover'
    }
  },

  // Books
  {
    name: 'The Art of Clean Code',
    description: 'Essential guide to writing maintainable, readable code. Learn best practices from industry experts with practical examples.',
    price: 24.99,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500'
    ],
    stockQuantity: 120,
    rating: 4.8,
    reviewCount: 789,
    tags: ['programming', 'software-development', 'clean-code', 'technical'],
    specifications: {
      'Pages': '352',
      'Publisher': 'Tech Press',
      'Language': 'English',
      'Format': 'Paperback'
    }
  },
  {
    name: 'Mindfulness for Beginners',
    description: 'Practical guide to meditation and mindfulness practices. Learn to reduce stress and increase awareness in daily life.',
    price: 16.99,
    originalPrice: 22.99,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'
    ],
    stockQuantity: 85,
    rating: 4.5,
    reviewCount: 234,
    tags: ['mindfulness', 'meditation', 'self-help', 'wellness'],
    specifications: {
      'Pages': '224',
      'Publisher': 'Wellness Books',
      'Language': 'English',
      'Format': 'Paperback'
    }
  },

  // Sports & Outdoors
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip yoga mat with superior grip and cushioning. Made from eco-friendly materials with alignment guides.',
    price: 39.99,
    category: 'sports',
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500'
    ],
    stockQuantity: 70,
    rating: 4.6,
    reviewCount: 345,
    tags: ['yoga', 'fitness', 'mat', 'eco-friendly', 'non-slip'],
    specifications: {
      'Thickness': '6mm',
      'Material': 'TPE (Eco-friendly)',
      'Size': '72" x 24"',
      'Features': 'Non-slip, Alignment guides'
    }
  },
  {
    name: 'Resistance Bands Set Pro',
    description: 'Complete set of resistance bands for full-body workouts. Includes 5 bands with different resistance levels and accessories.',
    price: 29.99,
    originalPrice: 39.99,
    category: 'sports',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500'
    ],
    stockQuantity: 95,
    rating: 4.4,
    reviewCount: 456,
    tags: ['resistance-bands', 'fitness', 'home-gym', 'portable', 'strength'],
    specifications: {
      'Bands': '5 resistance levels',
      'Material': 'Natural latex',
      'Accessories': 'Handles, door anchor, ankle straps',
      'Resistance': 'Light to Extra Heavy'
    }
  },

  // Beauty & Personal Care
  {
    name: 'Vitamin C Serum',
    description: 'Brightening vitamin C serum with hyaluronic acid. Helps reduce dark spots and improve skin radiance.',
    price: 24.99,
    category: 'beauty',
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500'
    ],
    stockQuantity: 110,
    rating: 4.5,
    reviewCount: 678,
    tags: ['skincare', 'vitamin-c', 'serum', 'anti-aging', 'brightening'],
    specifications: {
      'Volume': '30ml',
      'Key Ingredients': 'Vitamin C, Hyaluronic Acid',
      'Skin Type': 'All skin types',
      'Usage': 'Morning routine'
    }
  },
  {
    name: 'Moisturizing Face Cream',
    description: 'Rich, nourishing face cream with ceramides and peptides. Provides 24-hour hydration for smooth, healthy-looking skin.',
    price: 32.99,
    originalPrice: 42.99,
    category: 'beauty',
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500'
    ],
    stockQuantity: 65,
    rating: 4.7,
    reviewCount: 234,
    tags: ['skincare', 'moisturizer', 'face-cream', 'hydrating', 'ceramides'],
    specifications: {
      'Volume': '50ml',
      'Key Ingredients': 'Ceramides, Peptides, Hyaluronic Acid',
      'Skin Type': 'Dry to normal skin',
      'Usage': 'Day and night'
    }
  },
  {
    name: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike\'s greatest innovation.',
    price: 149.99,
    originalPrice: 179.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500'
    ],
    stockQuantity: 100,
    rating: 4.6,
    reviewCount: 2156,
    tags: ['sneakers', 'nike', 'sports', 'comfort'],
    specifications: {
      'Upper': 'Mesh and synthetic materials',
      'Midsole': 'Foam with Max Air unit',
      'Outsole': 'Rubber with waffle pattern',
      'Fit': 'True to size'
    }
  },
  {
    name: 'The Psychology of Money',
    description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel. Learn how psychology affects financial decisions and build better money habits.',
    price: 16.99,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500'
    ],
    stockQuantity: 200,
    rating: 4.7,
    reviewCount: 3421,
    tags: ['finance', 'psychology', 'bestseller', 'education'],
    specifications: {
      'Author': 'Morgan Housel',
      'Pages': '256',
      'Publisher': 'Harriman House',
      'Language': 'English',
      'Format': 'Paperback'
    }
  },
  {
    name: 'Instant Pot Duo 7-in-1',
    description: 'The original Instant Pot that started the electric pressure cooking revolution. 7 appliances in 1: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and warmer.',
    price: 79.99,
    originalPrice: 99.99,
    category: 'home',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500',
      'https://images.unsplash.com/photo-1585515656956-2a0b14d7b2a3?w=500'
    ],
    stockQuantity: 75,
    rating: 4.5,
    reviewCount: 8934,
    tags: ['kitchen', 'appliance', 'cooking', 'convenience'],
    specifications: {
      'Capacity': '6 Quart',
      'Functions': '7-in-1 Multi-Cooker',
      'Material': 'Stainless Steel',
      'Safety': '10+ safety mechanisms',
      'Warranty': '1 year'
    }
  },
  {
    name: 'Professional Yoga Mat',
    description: 'High-quality non-slip yoga mat perfect for all types of yoga, pilates, and floor exercises. Made from eco-friendly TPE material.',
    price: 39.99,
    category: 'sports',
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500'
    ],
    stockQuantity: 150,
    rating: 4.4,
    reviewCount: 567,
    tags: ['yoga', 'fitness', 'exercise', 'eco-friendly'],
    specifications: {
      'Material': 'TPE (Thermoplastic Elastomer)',
      'Thickness': '6mm',
      'Size': '72" x 24"',
      'Weight': '2.5 lbs',
      'Care': 'Machine washable'
    }
  },
  {
    name: 'Organic Face Moisturizer',
    description: 'Lightweight, fast-absorbing moisturizer with hyaluronic acid and vitamin E. Perfect for all skin types, providing 24-hour hydration.',
    price: 24.99,
    category: 'beauty',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500'
    ],
    stockQuantity: 120,
    rating: 4.3,
    reviewCount: 892,
    tags: ['skincare', 'organic', 'moisturizer', 'hyaluronic-acid'],
    specifications: {
      'Size': '1.7 fl oz',
      'Key Ingredients': 'Hyaluronic Acid, Vitamin E, Aloe Vera',
      'Skin Type': 'All skin types',
      'Cruelty Free': 'Yes',
      'Paraben Free': 'Yes'
    }
  },
  {
    name: 'LEGO Creator 3-in-1 Deep Sea Creatures',
    description: 'Build a shark, squid, or angler fish with this creative 3-in-1 set. Features posable joints and realistic details for imaginative play.',
    price: 15.99,
    category: 'toys',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
      'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=500'
    ],
    stockQuantity: 80,
    rating: 4.8,
    reviewCount: 234,
    tags: ['lego', 'building', 'creative', 'kids'],
    specifications: {
      'Pieces': '230',
      'Age Range': '7-12 years',
      'Models': '3 different builds',
      'Features': 'Posable joints',
      'Series': 'Creator 3-in-1'
    }
  },
  {
    name: 'Car Phone Mount',
    description: 'Universal car phone holder with strong suction cup and 360-degree rotation. Compatible with all smartphone sizes and most car dashboards.',
    price: 19.99,
    category: 'automotive',
    images: [
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500'
    ],
    stockQuantity: 200,
    rating: 4.2,
    reviewCount: 1456,
    tags: ['car-accessories', 'phone-mount', 'universal', 'safety'],
    specifications: {
      'Compatibility': 'Universal (4-7 inch phones)',
      'Mount Type': 'Dashboard suction cup',
      'Rotation': '360 degrees',
      'Material': 'ABS plastic + silicone',
      'Installation': 'Tool-free'
    }
  },
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music and calls.',
    price: 199.99,
    originalPrice: 249.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500'
    ],
    stockQuantity: 60,
    rating: 4.6,
    reviewCount: 789,
    tags: ['headphones', 'wireless', 'noise-cancelling', 'bluetooth'],
    specifications: {
      'Battery Life': '30 hours with ANC off',
      'Connectivity': 'Bluetooth 5.0',
      'Noise Cancellation': 'Active ANC',
      'Driver Size': '40mm',
      'Weight': '250g'
    }
  },
  {
    name: 'Cotton T-Shirt Pack',
    description: 'Pack of 3 premium cotton t-shirts in classic colors. Soft, comfortable, and durable. Perfect for everyday wear.',
    price: 29.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500'
    ],
    stockQuantity: 300,
    rating: 4.4,
    reviewCount: 1234,
    tags: ['t-shirt', 'cotton', 'basic', 'pack'],
    specifications: {
      'Material': '100% Cotton',
      'Pack Size': '3 shirts',
      'Colors': 'Black, White, Gray',
      'Fit': 'Regular fit',
      'Care': 'Machine washable'
    }
  },
  {
    name: 'JavaScript: The Definitive Guide',
    description: 'The comprehensive guide to JavaScript programming. Learn modern JavaScript features, best practices, and advanced concepts.',
    price: 59.99,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500'
    ],
    stockQuantity: 150,
    rating: 4.5,
    reviewCount: 567,
    tags: ['programming', 'javascript', 'technical', 'reference'],
    specifications: {
      'Author': 'David Flanagan',
      'Pages': '687',
      'Edition': '7th Edition',
      'Publisher': "O'Reilly Media",
      'Level': 'Beginner to Advanced'
    }
  },
  {
    name: 'Smart Home Security Camera',
    description: '1080p HD security camera with night vision, two-way audio, and motion detection. Monitor your home from anywhere with the mobile app.',
    price: 89.99,
    category: 'home',
    images: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?w=500',
      'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=500'
    ],
    stockQuantity: 90,
    rating: 4.3,
    reviewCount: 445,
    tags: ['security', 'camera', 'smart-home', 'surveillance'],
    specifications: {
      'Resolution': '1080p Full HD',
      'Night Vision': 'Up to 30 feet',
      'Audio': 'Two-way communication',
      'Storage': 'Cloud + Local SD card',
      'Connectivity': 'Wi-Fi 2.4GHz'
    }
  },
  {
    name: 'Resistance Bands Set',
    description: 'Complete resistance bands set with 5 different resistance levels, door anchor, handles, and ankle straps. Perfect for home workouts.',
    price: 34.99,
    category: 'sports',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500'
    ],
    stockQuantity: 180,
    rating: 4.5,
    reviewCount: 678,
    tags: ['fitness', 'resistance-bands', 'home-gym', 'exercise'],
    specifications: {
      'Resistance Levels': '5 (10-50 lbs)',
      'Material': 'Natural latex',
      'Includes': 'Door anchor, handles, ankle straps',
      'Portable': 'Yes',
      'Workout Guide': 'Included'
    }
  },
  {
    name: 'Advanced Vitamin C Serum',
    description: 'Potent vitamin C serum with 20% L-Ascorbic Acid. Brightens skin, reduces dark spots, and provides antioxidant protection.',
    price: 19.99,
    category: 'beauty',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500'
    ],
    stockQuantity: 140,
    rating: 4.4,
    reviewCount: 923,
    tags: ['vitamin-c', 'serum', 'skincare', 'brightening'],
    specifications: {
      'Concentration': '20% L-Ascorbic Acid',
      'Size': '1 fl oz',
      'Additional Ingredients': 'Vitamin E, Hyaluronic Acid',
      'Suitable For': 'All skin types',
      'Usage': 'Morning application'
    }
  },
  {
    name: 'Remote Control Drone',
    description: 'Easy-to-fly drone with HD camera, altitude hold, and one-key takeoff/landing. Perfect for beginners and aerial photography.',
    price: 129.99,
    originalPrice: 159.99,
    category: 'toys',
    images: [
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500'
    ],
    stockQuantity: 45,
    rating: 4.2,
    reviewCount: 334,
    tags: ['drone', 'camera', 'remote-control', 'aerial'],
    specifications: {
      'Camera': '720p HD',
      'Flight Time': '15 minutes',
      'Control Range': '100 meters',
      'Features': 'Altitude hold, headless mode',
      'Age': '14+ years'
    }
  },
  {
    name: 'Car Air Freshener Set',
    description: 'Long-lasting car air fresheners in 6 different scents. Easy clip-on design that attaches to air vents for continuous freshness.',
    price: 12.99,
    category: 'automotive',
    images: [
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500',
      'https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?w=500'
    ],
    stockQuantity: 250,
    rating: 4.1,
    reviewCount: 789,
    tags: ['air-freshener', 'car-accessories', 'scent', 'pack'],
    specifications: {
      'Pack Size': '6 pieces',
      'Scents': 'Ocean, Vanilla, Citrus, Pine, Lavender, New Car',
      'Duration': '30-45 days each',
      'Mount Type': 'Vent clip',
      'Size': 'Compact design'
    }
  },
  {
    name: 'Gaming Mechanical Keyboard',
    description: 'RGB backlit mechanical gaming keyboard with blue switches, anti-ghosting, and programmable keys. Perfect for gaming and typing.',
    price: 79.99,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'
    ],
    stockQuantity: 70,
    rating: 4.6,
    reviewCount: 456,
    tags: ['gaming', 'keyboard', 'mechanical', 'rgb'],
    specifications: {
      'Switch Type': 'Blue mechanical switches',
      'Backlight': 'RGB with multiple effects',
      'Layout': 'Full size (104 keys)',
      'Features': 'Anti-ghosting, programmable keys',
      'Connectivity': 'USB wired'
    }
  },
  {
    name: 'Denim Jacket',
    description: 'Classic denim jacket in vintage wash. Timeless style that pairs well with any outfit. Made from durable cotton denim.',
    price: 69.99,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?w=500'
    ],
    stockQuantity: 85,
    rating: 4.3,
    reviewCount: 234,
    tags: ['denim', 'jacket', 'vintage', 'classic'],
    specifications: {
      'Material': '100% Cotton Denim',
      'Wash': 'Vintage blue',
      'Fit': 'Regular fit',
      'Features': 'Button closure, chest pockets',
      'Care': 'Machine wash cold'
    }
  },
  {
    name: 'Cookbook: Healthy Meals',
    description: 'Collection of 100+ healthy and delicious recipes for every meal. Includes nutritional information and cooking tips.',
    price: 24.99,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500'
    ],
    stockQuantity: 110,
    rating: 4.5,
    reviewCount: 345,
    tags: ['cookbook', 'healthy', 'recipes', 'nutrition'],
    specifications: {
      'Recipes': '100+ healthy meals',
      'Pages': '320',
      'Features': 'Nutritional info, prep times',
      'Dietary Options': 'Vegetarian, vegan, gluten-free',
      'Format': 'Hardcover'
    }
  }
];

const adminUser = {
  email: 'admin@ecommerce.com',
  password: 'Admin123!',
  firstName: 'Admin',
  lastName: 'User',
  role: 'admin',
  isEmailVerified: true,
};

const regularUser = {
  email: 'user@example.com',
  password: 'User123!',
  firstName: 'John',
  lastName: 'Doe',
  role: 'user',
  isEmailVerified: true,
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(config.mongoose.url, config.mongoose.options);
    logger.info('Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    logger.info('Cleared existing data');

    // Create admin user
    const admin = new User(adminUser);
    await admin.save();
    logger.info('Created admin user');

    // Create regular user
    const user = new User(regularUser);
    await user.save();
    logger.info('Created regular user');

    // Create products
    for (const productData of sampleProducts) {
      const product = new Product(productData);
      await product.save();
    }
    logger.info(`Created ${sampleProducts.length} products`);

    logger.info('Database seeding completed successfully!');
    logger.info('Admin credentials: admin@ecommerce.com / Admin123!');
    logger.info('User credentials: user@example.com / User123!');

    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
