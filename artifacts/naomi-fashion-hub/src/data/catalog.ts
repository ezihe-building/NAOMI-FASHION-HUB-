export interface ClothingItem {
  id: string;
  brand: string;
  name: string;
  price: number;
  category: 'tops' | 'bottoms' | 'outerwear' | 'shoes' | 'dresses' | 'accessories' | 'hats' | 'suits' | 'sportswear' | 'luxury';
  gender: 'men' | 'women' | 'unisex';
  color: string;
  isNew?: boolean;
}

export const MOCK_CATALOG: ClothingItem[] = Array.from({ length: 120 }).map((_, i) => {
  const brands = ['Burberry', 'Gucci', 'Louis Vuitton', 'Chanel', 'Prada', 'Nike', 'Adidas', 'Zara', 'H&M', 'ASOS', 'Versace', 'Balenciaga', 'Off-White', 'Clan', 'Fruché', 'Industrie Africa'];
  const categories: ClothingItem['category'][] = ['tops', 'bottoms', 'outerwear', 'shoes', 'dresses', 'accessories', 'hats'];
  const genders: ClothingItem['gender'][] = ['men', 'women', 'unisex'];
  const colors = ['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#888888'];
  
  const brand = brands[Math.floor(Math.random() * brands.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const gender = genders[Math.floor(Math.random() * genders.length)];
  const color = colors[Math.floor(Math.random() * colors.length)];
  
  let price = 0;
  if (['Zara', 'H&M', 'ASOS'].includes(brand)) price = Math.floor(Math.random() * 70000) + 15000;
  else if (['Nike', 'Adidas'].includes(brand)) price = Math.floor(Math.random() * 155000) + 45000;
  else price = Math.floor(Math.random() * 600000) + 275000;

  return {
    id: `item-${i}`,
    brand,
    name: `${brand} ${category.charAt(0).toUpperCase() + category.slice(1)}`,
    price,
    category,
    gender,
    color,
    isNew: Math.random() > 0.8,
  };
});
