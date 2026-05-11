export interface ClothingItem {
  id: string;
  brand: string;
  name: string;
  price: number;
  category: 'tops' | 'bottoms' | 'outerwear' | 'shoes' | 'dresses' | 'accessories' | 'hats' | 'suits' | 'sportswear';
  gender: 'men' | 'women' | 'unisex';
  color: string;
  image: string;
  isNew?: boolean;
}

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop&auto=format&q=80`;

export const MOCK_CATALOG: ClothingItem[] = [
  // ─── MEN'S TOPS ───
  { id: 'm-top-01', brand: 'H&M', name: 'Slim Fit Crew-Neck Tee', price: 5500, category: 'tops', gender: 'men', color: '#ffffff', image: u('1618354691373-d851c5c3a990'), isNew: false },
  { id: 'm-top-02', brand: 'Zara', name: 'Structured Oxford Shirt', price: 14500, category: 'tops', gender: 'men', color: '#dbeafe', image: u('1596755389378-c31d21fd1273') },
  { id: 'm-top-03', brand: 'Nike', name: 'Air Logo Graphic Tee', price: 22000, category: 'tops', gender: 'men', color: '#000000', image: u('1556821840-3a63f15732ce') },
  { id: 'm-top-04', brand: 'Adidas', name: 'Originals Trefoil Hoodie', price: 35000, category: 'tops', gender: 'men', color: '#1e3a5f', image: u('1607345366928-199ea26cfe3e') },
  { id: 'm-top-05', brand: 'Ralph Lauren', name: 'Classic Pique Polo', price: 65000, category: 'tops', gender: 'men', color: '#15803d', image: u('1630335041843-75a04ca524e3') },
  { id: 'm-top-06', brand: 'Tommy Hilfiger', name: 'Logo Stripe Polo Shirt', price: 55000, category: 'tops', gender: 'men', color: '#1d4ed8', image: u('1583743814966-8936f5b7be1a') },
  { id: 'm-top-07', brand: 'Stone Island', name: 'Compass Badge Sweatshirt', price: 145000, category: 'tops', gender: 'men', color: '#6b7280', image: u('1614676471928-2ed0ad1061a4'), isNew: true },
  { id: 'm-top-08', brand: 'Off-White', name: 'Diagonal Stripe Arrow Tee', price: 185000, category: 'tops', gender: 'men', color: '#f5f5f4', image: u('1576566588028-4147f3842f27'), isNew: true },
  { id: 'm-top-09', brand: 'Gucci', name: 'GG Embossed Cotton Polo', price: 320000, category: 'tops', gender: 'men', color: '#1c1917', image: u('1596701088748-a9574ad03f49') },
  { id: 'm-top-10', brand: 'Burberry', name: 'Check Poplin Dress Shirt', price: 275000, category: 'tops', gender: 'men', color: '#c8b49a', image: u('1618354691373-d851c5c3a990') },
  { id: 'm-top-11', brand: 'Prada', name: 'Re-Nylon Logo T-Shirt', price: 295000, category: 'tops', gender: 'men', color: '#0c0a09', image: u('1607345366928-199ea26cfe3e') },
  { id: 'm-top-12', brand: 'ASOS', name: 'Oversized Longline Tee', price: 8500, category: 'tops', gender: 'men', color: '#374151', image: u('1630335041843-75a04ca524e3') },
  { id: 'm-top-13', brand: 'Calvin Klein', name: 'Modern Cotton V-Neck', price: 38000, category: 'tops', gender: 'men', color: '#e5e7eb', image: u('1618354691373-d851c5c3a990') },
  { id: 'm-top-14', brand: 'Carhartt', name: 'WIP Chase Script Tee', price: 45000, category: 'tops', gender: 'men', color: '#78350f', image: u('1583743814966-8936f5b7be1a'), isNew: true },
  { id: 'm-top-15', brand: 'Supreme', name: 'Box Logo Tee', price: 120000, category: 'tops', gender: 'men', color: '#dc2626', image: u('1576566588028-4147f3842f27') },
  { id: 'm-top-16', brand: 'Fruché', name: 'Ankara Print Button Shirt', price: 28000, category: 'tops', gender: 'men', color: '#7c3aed', image: u('1596755389378-c31d21fd1273'), isNew: true },
  { id: 'm-top-17', brand: 'Versace', name: 'Medusa Head Graphic Tee', price: 265000, category: 'tops', gender: 'men', color: '#fbbf24', image: u('1556821840-3a63f15732ce') },
  { id: 'm-top-18', brand: 'Balenciaga', name: 'Oversized Logo Hoodie', price: 380000, category: 'tops', gender: 'men', color: '#111827', image: u('1607345366928-199ea26cfe3e'), isNew: true },

  // ─── MEN'S BOTTOMS ───
  { id: 'm-bot-01', brand: 'H&M', name: 'Slim Fit Chino Trousers', price: 9500, category: 'bottoms', gender: 'men', color: '#d4b896', image: u('1624378439575-d8705ad7ae80') },
  { id: 'm-bot-02', brand: 'Zara', name: 'Skinny Fit Jeans', price: 16500, category: 'bottoms', gender: 'men', color: '#1e3a5f', image: u('1542574271-7f3b92e6c821') },
  { id: 'm-bot-03', brand: 'Levi\'s', name: '501 Original Straight Jeans', price: 32000, category: 'bottoms', gender: 'men', color: '#1e40af', image: u('1614680376408-81e91ffe3db7') },
  { id: 'm-bot-04', brand: 'Nike', name: 'Tech Fleece Joggers', price: 45000, category: 'bottoms', gender: 'men', color: '#111827', image: u('1473966968600-fa801b869a1a') },
  { id: 'm-bot-05', brand: 'Adidas', name: 'Tiro Track Pants', price: 28000, category: 'bottoms', gender: 'men', color: '#0f172a', image: u('1624378439575-d8705ad7ae80') },
  { id: 'm-bot-06', brand: 'Carhartt', name: 'Double Knee Cargo Pants', price: 75000, category: 'bottoms', gender: 'men', color: '#78350f', image: u('1542574271-7f3b92e6c821'), isNew: true },
  { id: 'm-bot-07', brand: 'Off-White', name: 'Diagonal Stripe Sweatpants', price: 195000, category: 'bottoms', gender: 'men', color: '#6b7280', image: u('1614680376408-81e91ffe3db7') },
  { id: 'm-bot-08', brand: 'Gucci', name: 'GG Jacquard Track Pants', price: 385000, category: 'bottoms', gender: 'men', color: '#14532d', image: u('1473966968600-fa801b869a1a') },
  { id: 'm-bot-09', brand: 'Prada', name: 'Nylon Cargo Trousers', price: 350000, category: 'bottoms', gender: 'men', color: '#1c1917', image: u('1624378439575-d8705ad7ae80') },
  { id: 'm-bot-10', brand: 'Ralph Lauren', name: 'Straight-Fit Chinos', price: 55000, category: 'bottoms', gender: 'men', color: '#c8b49a', image: u('1542574271-7f3b92e6c821') },
  { id: 'm-bot-11', brand: 'ASOS', name: 'Wide Leg Utility Jogger', price: 11000, category: 'bottoms', gender: 'men', color: '#374151', image: u('1473966968600-fa801b869a1a') },
  { id: 'm-bot-12', brand: 'Clan', name: 'Kente Print Wide Trousers', price: 35000, category: 'bottoms', gender: 'men', color: '#b45309', image: u('1614680376408-81e91ffe3db7'), isNew: true },

  // ─── MEN'S OUTERWEAR ───
  { id: 'm-out-01', brand: 'Zara', name: 'Faux Leather Biker Jacket', price: 32000, category: 'outerwear', gender: 'men', color: '#1c1917', image: u('1591047139829-d91aecb6caea') },
  { id: 'm-out-02', brand: 'H&M', name: 'Puffer Jacket', price: 18000, category: 'outerwear', gender: 'men', color: '#0c4a6e', image: u('1520019819791-ef82bb80a79b') },
  { id: 'm-out-03', brand: 'Nike', name: 'Windrunner Hooded Jacket', price: 62000, category: 'outerwear', gender: 'men', color: '#dc2626', image: u('1551028719-00167b16eac5') },
  { id: 'm-out-04', brand: 'Carhartt', name: 'Active Jacket', price: 95000, category: 'outerwear', gender: 'men', color: '#78350f', image: u('1591047139829-d91aecb6caea') },
  { id: 'm-out-05', brand: 'Stone Island', name: 'Ghost Piece Jacket', price: 285000, category: 'outerwear', gender: 'men', color: '#9ca3af', image: u('1520019819791-ef82bb80a79b'), isNew: true },
  { id: 'm-out-06', brand: 'Burberry', name: 'Kensington Trench Coat', price: 450000, category: 'outerwear', gender: 'men', color: '#c8b49a', image: u('1548624149-f9c0ea5c3a1d') },
  { id: 'm-out-07', brand: 'Balenciaga', name: 'Puffer Oversized Jacket', price: 520000, category: 'outerwear', gender: 'men', color: '#111827', image: u('1551028719-00167b16eac5'), isNew: true },
  { id: 'm-out-08', brand: 'Moncler', name: 'Maya Short Down Jacket', price: 680000, category: 'outerwear', gender: 'men', color: '#1e3a5f', image: u('1591047139829-d91aecb6caea') },
  { id: 'm-out-09', brand: 'Alpha Industries', name: 'MA-1 Slim Fit Bomber', price: 85000, category: 'outerwear', gender: 'men', color: '#4b5563', image: u('1520019819791-ef82bb80a79b'), isNew: true },
  { id: 'm-out-10', brand: 'Acne Studios', name: 'Relaxed-Fit Padded Jacket', price: 225000, category: 'outerwear', gender: 'men', color: '#ecfdf5', image: u('1551028719-00167b16eac5') },

  // ─── MEN'S SHOES ───
  { id: 'm-sho-01', brand: 'Nike', name: 'Air Force 1 Low', price: 55000, category: 'shoes', gender: 'men', color: '#ffffff', image: u('1606107557195-0e29a4b5b4aa') },
  { id: 'm-sho-02', brand: 'Nike', name: 'Air Jordan 1 Retro High', price: 95000, category: 'shoes', gender: 'men', color: '#dc2626', image: u('1542291026-7eec264c27ff') },
  { id: 'm-sho-03', brand: 'Adidas', name: 'Ultraboost 22', price: 72000, category: 'shoes', gender: 'men', color: '#111827', image: u('1549298916-b41d501d3772') },
  { id: 'm-sho-04', brand: 'Adidas', name: 'Stan Smith Lux', price: 48000, category: 'shoes', gender: 'men', color: '#ffffff', image: u('1542621334-a254cf47733d') },
  { id: 'm-sho-05', brand: 'New Balance', name: '990v5 Made in USA', price: 88000, category: 'shoes', gender: 'men', color: '#6b7280', image: u('1473966968600-fa801b869a1a') },
  { id: 'm-sho-06', brand: 'Puma', name: 'Suede Classic XXI', price: 38000, category: 'shoes', gender: 'men', color: '#7c3aed', image: u('1595950653106-bdbea89a78bb') },
  { id: 'm-sho-07', brand: 'Gucci', name: 'Ace GG Supreme Canvas', price: 375000, category: 'shoes', gender: 'men', color: '#c8b49a', image: u('1584735175097-7f5f2b09cb68') },
  { id: 'm-sho-08', brand: 'Balenciaga', name: 'Triple S Sneaker', price: 450000, category: 'shoes', gender: 'men', color: '#f5f5f4', image: u('1606107557195-0e29a4b5b4aa'), isNew: true },
  { id: 'm-sho-09', brand: 'Louis Vuitton', name: 'LV Archlight Sneaker', price: 520000, category: 'shoes', gender: 'men', color: '#fbbf24', image: u('1542291026-7eec264c27ff'), isNew: true },
  { id: 'm-sho-10', brand: 'Timberland', name: '6-Inch Premium Waterproof Boot', price: 68000, category: 'shoes', gender: 'men', color: '#92400e', image: u('1549298916-b41d501d3772') },
  { id: 'm-sho-11', brand: 'Dr. Martens', name: '1460 Smooth Leather Boot', price: 75000, category: 'shoes', gender: 'men', color: '#1c1917', image: u('1542621334-a254cf47733d') },
  { id: 'm-sho-12', brand: 'Vans', name: 'Old Skool Pro Skate Shoe', price: 32000, category: 'shoes', gender: 'unisex', color: '#000000', image: u('1595950653106-bdbea89a78bb') },

  // ─── MEN'S SUITS ───
  { id: 'm-suit-01', brand: 'Zara', name: 'Slim Fit Pinstripe Suit', price: 55000, category: 'suits', gender: 'men', color: '#1e3a5f', image: u('1617127365659-c47fa864d8bc') },
  { id: 'm-suit-02', brand: 'Hugo Boss', name: 'Huge Slim-Fit Two-Piece Suit', price: 285000, category: 'suits', gender: 'men', color: '#1c1917', image: u('1617127365659-c47fa864d8bc') },
  { id: 'm-suit-03', brand: 'Gucci', name: 'Wool Silk Single-Breast Suit', price: 750000, category: 'suits', gender: 'men', color: '#14532d', image: u('1617127365659-c47fa864d8bc'), isNew: true },
  { id: 'm-suit-04', brand: 'Clan', name: 'Ankara Two-Piece Senator Suit', price: 48000, category: 'suits', gender: 'men', color: '#b45309', image: u('1617127365659-c47fa864d8bc'), isNew: true },
  { id: 'm-suit-05', brand: 'H&M', name: 'Regular Fit Suit Jacket', price: 28000, category: 'suits', gender: 'men', color: '#374151', image: u('1617127365659-c47fa864d8bc') },

  // ─── WOMEN'S TOPS ───
  { id: 'w-top-01', brand: 'H&M', name: 'Ribbed Crop Top', price: 6000, category: 'tops', gender: 'women', color: '#fde68a', image: u('1578587018452-892bacefd3f2') },
  { id: 'w-top-02', brand: 'Zara', name: 'Flowy Satin Blouse', price: 18500, category: 'tops', gender: 'women', color: '#fdf4ff', image: u('1551163943-3f7253a8b4c1') },
  { id: 'w-top-03', brand: 'ASOS', name: 'Bardot Ruched Top', price: 9500, category: 'tops', gender: 'women', color: '#fecaca', image: u('1596701088748-a9574ad03f49') },
  { id: 'w-top-04', brand: 'Nike', name: 'Dri-FIT One Cropped Tank', price: 22000, category: 'tops', gender: 'women', color: '#111827', image: u('1578587018452-892bacefd3f2') },
  { id: 'w-top-05', brand: 'Reformation', name: 'Linen Button-Down Shirt', price: 75000, category: 'tops', gender: 'women', color: '#ecfdf5', image: u('1551163943-3f7253a8b4c1') },
  { id: 'w-top-06', brand: 'Stella McCartney', name: 'Vegan Leather Bodice Top', price: 285000, category: 'tops', gender: 'women', color: '#1c1917', image: u('1596701088748-a9574ad03f49'), isNew: true },
  { id: 'w-top-07', brand: 'Versace', name: 'Baroque Print Silk Shirt', price: 420000, category: 'tops', gender: 'women', color: '#fbbf24', image: u('1578587018452-892bacefd3f2') },
  { id: 'w-top-08', brand: 'Chanel', name: 'Signature Tweed Jacket-Top', price: 680000, category: 'tops', gender: 'women', color: '#f5f5f4', image: u('1551163943-3f7253a8b4c1'), isNew: true },
  { id: 'w-top-09', brand: 'Fruché', name: 'Kente Cowl-Neck Crop Blouse', price: 32000, category: 'tops', gender: 'women', color: '#7c3aed', image: u('1596701088748-a9574ad03f49'), isNew: true },
  { id: 'w-top-10', brand: 'Prada', name: 'Re-Nylon Padded Crop Top', price: 345000, category: 'tops', gender: 'women', color: '#6b7280', image: u('1578587018452-892bacefd3f2') },

  // ─── WOMEN'S BOTTOMS ───
  { id: 'w-bot-01', brand: 'H&M', name: 'High-Waist Wide Leg Trousers', price: 10500, category: 'bottoms', gender: 'women', color: '#d1d5db', image: u('1434389677669-e08b4cac3105') },
  { id: 'w-bot-02', brand: 'Zara', name: 'Flowing Midi Skirt', price: 16000, category: 'bottoms', gender: 'women', color: '#fce7f3', image: u('1485518882989-dc960da09be3') },
  { id: 'w-bot-03', brand: 'ASOS', name: 'Satin Bias-Cut Mini Skirt', price: 11000, category: 'bottoms', gender: 'women', color: '#c084fc', image: u('1434389677669-e08b4cac3105') },
  { id: 'w-bot-04', brand: 'Levi\'s', name: 'High-Waisted Mom Jeans', price: 28000, category: 'bottoms', gender: 'women', color: '#1e40af', image: u('1485518882989-dc960da09be3') },
  { id: 'w-bot-05', brand: 'Bottega Veneta', name: 'Leather Pencil Skirt', price: 480000, category: 'bottoms', gender: 'women', color: '#78350f', image: u('1434389677669-e08b4cac3105'), isNew: true },
  { id: 'w-bot-06', brand: 'Prada', name: 'Nylon Mini Skirt', price: 295000, category: 'bottoms', gender: 'women', color: '#111827', image: u('1485518882989-dc960da09be3') },
  { id: 'w-bot-07', brand: 'Clan', name: 'Adire Wrap Midi Skirt', price: 22000, category: 'bottoms', gender: 'women', color: '#0c4a6e', image: u('1434389677669-e08b4cac3105'), isNew: true },
  { id: 'w-bot-08', brand: 'Gucci', name: 'GG Denim Mini Skirt', price: 395000, category: 'bottoms', gender: 'women', color: '#1e40af', image: u('1485518882989-dc960da09be3') },

  // ─── WOMEN'S DRESSES ───
  { id: 'w-dre-01', brand: 'H&M', name: 'Floral Jersey Midi Dress', price: 13500, category: 'dresses', gender: 'women', color: '#fef3c7', image: u('1539109136881-3be0616acf4b') },
  { id: 'w-dre-02', brand: 'Zara', name: 'Satin Slip Dress', price: 22000, category: 'dresses', gender: 'women', color: '#e879f9', image: u('1585487000160-6ebcfceb0d03') },
  { id: 'w-dre-03', brand: 'ASOS', name: 'Sequin Mini Party Dress', price: 18000, category: 'dresses', gender: 'women', color: '#fbbf24', image: u('1519235826088-5e82c78d6cc0') },
  { id: 'w-dre-04', brand: 'Reformation', name: 'Linen Wrap Midi Dress', price: 78000, category: 'dresses', gender: 'women', color: '#ecfdf5', image: u('1515372932011-a41986b9f72f') },
  { id: 'w-dre-05', brand: 'Stella McCartney', name: 'Embroidered Crepe Gown', price: 520000, category: 'dresses', gender: 'women', color: '#f0fdf4', image: u('1539109136881-3be0616acf4b'), isNew: true },
  { id: 'w-dre-06', brand: 'Valentino', name: 'Pleated Chiffon Maxi Dress', price: 685000, category: 'dresses', gender: 'women', color: '#fecdd3', image: u('1585487000160-6ebcfceb0d03'), isNew: true },
  { id: 'w-dre-07', brand: 'Versace', name: 'Baroque Print Mini Dress', price: 490000, category: 'dresses', gender: 'women', color: '#fbbf24', image: u('1519235826088-5e82c78d6cc0') },
  { id: 'w-dre-08', brand: 'Fruché', name: 'Adire Tie-Dye Maxi Dress', price: 45000, category: 'dresses', gender: 'women', color: '#7c3aed', image: u('1515372932011-a41986b9f72f'), isNew: true },
  { id: 'w-dre-09', brand: 'Chanel', name: 'Little Black Shift Dress', price: 750000, category: 'dresses', gender: 'women', color: '#1c1917', image: u('1539109136881-3be0616acf4b') },
  { id: 'w-dre-10', brand: 'Prada', name: 'Re-Nylon A-Line Dress', price: 420000, category: 'dresses', gender: 'women', color: '#111827', image: u('1585487000160-6ebcfceb0d03') },

  // ─── WOMEN'S OUTERWEAR ───
  { id: 'w-out-01', brand: 'H&M', name: 'Double-Breasted Blazer', price: 22000, category: 'outerwear', gender: 'women', color: '#374151', image: u('1548624149-f9c0ea5c3a1d') },
  { id: 'w-out-02', brand: 'Zara', name: 'Oversized Trench Coat', price: 38000, category: 'outerwear', gender: 'women', color: '#d4b896', image: u('1520975954732-35dd22299614') },
  { id: 'w-out-03', brand: 'Mango', name: 'Faux Fur Collar Coat', price: 48000, category: 'outerwear', gender: 'women', color: '#f5f5f4', image: u('1479064555552-3ef4979f485b') },
  { id: 'w-out-04', brand: 'Burberry', name: 'Kensington Heritage Trench', price: 580000, category: 'outerwear', gender: 'women', color: '#c8b49a', image: u('1548624149-f9c0ea5c3a1d') },
  { id: 'w-out-05', brand: 'Max Mara', name: 'Camel Wool Teddy Coat', price: 420000, category: 'outerwear', gender: 'women', color: '#c8a97e', image: u('1520975954732-35dd22299614'), isNew: true },
  { id: 'w-out-06', brand: 'Stella McCartney', name: 'Eco Alter Nappa Biker Jacket', price: 380000, category: 'outerwear', gender: 'women', color: '#1c1917', image: u('1479064555552-3ef4979f485b'), isNew: true },
  { id: 'w-out-07', brand: 'Gucci', name: 'GG Jacquard Denim Jacket', price: 495000, category: 'outerwear', gender: 'women', color: '#1e40af', image: u('1548624149-f9c0ea5c3a1d') },
  { id: 'w-out-08', brand: 'Prada', name: 'Re-Nylon Cropped Puffer', price: 420000, category: 'outerwear', gender: 'women', color: '#111827', image: u('1520975954732-35dd22299614') },

  // ─── WOMEN'S SHOES ───
  { id: 'w-sho-01', brand: 'Nike', name: 'Air Max 90 Women\'s', price: 52000, category: 'shoes', gender: 'women', color: '#ffffff', image: u('1606107557195-0e29a4b5b4aa') },
  { id: 'w-sho-02', brand: 'Adidas', name: 'Samba OG Women\'s', price: 48000, category: 'shoes', gender: 'women', color: '#1c1917', image: u('1542621334-a254cf47733d') },
  { id: 'w-sho-03', brand: 'Steve Madden', name: 'Brixton Loafer', price: 35000, category: 'shoes', gender: 'women', color: '#1c1917', image: u('1584735175097-7f5f2b09cb68') },
  { id: 'w-sho-04', brand: 'Bottega Veneta', name: 'Lido Mule Sandal', price: 390000, category: 'shoes', gender: 'women', color: '#c8a97e', image: u('1595950653106-bdbea89a78bb'), isNew: true },
  { id: 'w-sho-05', brand: 'Gucci', name: 'GG Marmont Platform Mule', price: 420000, category: 'shoes', gender: 'women', color: '#1c1917', image: u('1584735175097-7f5f2b09cb68') },
  { id: 'w-sho-06', brand: 'Prada', name: 'Monolith Brushed Leather Boot', price: 480000, category: 'shoes', gender: 'women', color: '#111827', image: u('1595950653106-bdbea89a78bb'), isNew: true },
  { id: 'w-sho-07', brand: 'Zara', name: 'Block Heel Strappy Sandal', price: 18500, category: 'shoes', gender: 'women', color: '#fef3c7', image: u('1542621334-a254cf47733d') },
  { id: 'w-sho-08', brand: 'Jimmy Choo', name: 'Romy 85 Suede Pump', price: 350000, category: 'shoes', gender: 'women', color: '#fecdd3', image: u('1584735175097-7f5f2b09cb68') },

  // ─── ACCESSORIES ───
  { id: 'acc-01', brand: 'Rolex', name: 'Submariner Date 41mm', price: 2500000, category: 'accessories', gender: 'unisex', color: '#fbbf24', image: u('1611601679541-5f7e193af432') },
  { id: 'acc-02', brand: 'Louis Vuitton', name: 'Neverfull MM Monogram', price: 750000, category: 'accessories', gender: 'unisex', color: '#c8a97e', image: u('1590874103328-eac38a683ce7'), isNew: false },
  { id: 'acc-03', brand: 'Gucci', name: 'Marmont Mini Crossbody Bag', price: 420000, category: 'accessories', gender: 'unisex', color: '#fbbf24', image: u('1553062407-98eeb64c6a62') },
  { id: 'acc-04', brand: 'Chanel', name: 'Classic Flap Bag Medium', price: 850000, category: 'accessories', gender: 'unisex', color: '#1c1917', image: u('1590874103328-eac38a683ce7'), isNew: true },
  { id: 'acc-05', brand: 'Ray-Ban', name: 'Wayfarer Classic Sunglasses', price: 45000, category: 'accessories', gender: 'unisex', color: '#111827', image: u('1584917865442-de89df76afd3') },
  { id: 'acc-06', brand: 'Prada', name: 'Symbole Oversized Sunglasses', price: 185000, category: 'accessories', gender: 'unisex', color: '#1c1917', image: u('1584917865442-de89df76afd3'), isNew: true },
  { id: 'acc-07', brand: 'Bottega Veneta', name: 'Cassette Shoulder Bag', price: 580000, category: 'accessories', gender: 'unisex', color: '#c8a97e', image: u('1553062407-98eeb64c6a62') },
  { id: 'acc-08', brand: 'Cartier', name: 'Love Bracelet Yellow Gold', price: 1850000, category: 'accessories', gender: 'unisex', color: '#fbbf24', image: u('1611601679541-5f7e193af432') },
  { id: 'acc-09', brand: 'H&M', name: 'Canvas Tote Bag', price: 4500, category: 'accessories', gender: 'unisex', color: '#ecfdf5', image: u('1590874103328-eac38a683ce7') },
  { id: 'acc-10', brand: 'Fruché', name: 'Beaded Ankara Clutch Bag', price: 18000, category: 'accessories', gender: 'women', color: '#7c3aed', image: u('1553062407-98eeb64c6a62'), isNew: true },

  // ─── HATS ───
  { id: 'hat-01', brand: 'Carhartt', name: 'Acrylic Watch Hat Beanie', price: 12000, category: 'hats', gender: 'unisex', color: '#78350f', image: u('1521369189836-2f825e4a3b91') },
  { id: 'hat-02', brand: 'New Era', name: '9FIFTY NBA Snapback', price: 22000, category: 'hats', gender: 'unisex', color: '#1e3a5f', image: u('1521369189836-2f825e4a3b91') },
  { id: 'hat-03', brand: 'Gucci', name: 'GG Baseball Cap', price: 145000, category: 'hats', gender: 'unisex', color: '#1c1917', image: u('1521369189836-2f825e4a3b91'), isNew: true },
  { id: 'hat-04', brand: 'Balenciaga', name: 'Logo-Embroidered Dad Cap', price: 175000, category: 'hats', gender: 'unisex', color: '#374151', image: u('1521369189836-2f825e4a3b91') },
  { id: 'hat-05', brand: 'Zara', name: 'Wool Blend Bucket Hat', price: 9500, category: 'hats', gender: 'unisex', color: '#d4b896', image: u('1521369189836-2f825e4a3b91') },
  { id: 'hat-06', brand: 'Fruché', name: 'Ankara Print Turban Wrap', price: 8000, category: 'hats', gender: 'women', color: '#b45309', image: u('1521369189836-2f825e4a3b91'), isNew: true },

  // ─── SPORTSWEAR ───
  { id: 'spo-01', brand: 'Nike', name: 'Pro Dri-FIT Training Set', price: 58000, category: 'sportswear', gender: 'unisex', color: '#111827', image: u('1556821840-3a63f15732ce') },
  { id: 'spo-02', brand: 'Adidas', name: 'Tiro 23 League Tracksuit', price: 48000, category: 'sportswear', gender: 'unisex', color: '#1e3a5f', image: u('1614676471928-2ed0ad1061a4') },
  { id: 'spo-03', brand: 'Under Armour', name: 'HeatGear Armour Compressions', price: 32000, category: 'sportswear', gender: 'men', color: '#374151', image: u('1556821840-3a63f15732ce') },
  { id: 'spo-04', brand: 'Gymshark', name: 'Vital Seamless Sports Set', price: 42000, category: 'sportswear', gender: 'women', color: '#d946ef', image: u('1614676471928-2ed0ad1061a4'), isNew: true },
  { id: 'spo-05', brand: 'Lululemon', name: 'Align 25" High-Rise Leggings', price: 55000, category: 'sportswear', gender: 'women', color: '#111827', image: u('1556821840-3a63f15732ce'), isNew: true },
  { id: 'spo-06', brand: 'Fila', name: 'Heritage Tennis Polo', price: 25000, category: 'sportswear', gender: 'unisex', color: '#dc2626', image: u('1614676471928-2ed0ad1061a4') },
];
