import { useEffect, useState } from 'react';
import { Filter } from 'lucide-react';
import { supabase, Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, selectedCategory, sortBy]);

  const fallback: Product[] = [
    { id: '1', name: 'Wireless Earbuds', description: 'Bluetooth 5.3, 30h battery life, ENC mic', price: 1999, image_url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1200&auto=format&fit=crop', category: 'Audio', stock: 50, featured: true, created_at: new Date().toISOString() },
    { id: '2', name: 'Smartwatch Pro', description: 'AMOLED display, SpO2, GPS', price: 4999, image_url: 'https://images.unsplash.com/photo-1518384401463-d3876163c195?q=80&w=1200&auto=format&fit=crop', category: 'Wearables', stock: 30, featured: true, created_at: new Date().toISOString() },
    { id: '3', name: 'Gaming Mouse', description: 'Ergonomic, 6 buttons, RGB', price: 1299, image_url: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1200&auto=format&fit=crop', category: 'Accessories', stock: 100, featured: false, created_at: new Date().toISOString() },
    { id: '4', name: 'Mechanical Keyboard', description: 'Blue switches, RGB backlight', price: 3499, image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop', category: 'Accessories', stock: 60, featured: false, created_at: new Date().toISOString() },
    { id: '5', name: '4K Monitor 27"', description: 'IPS, 60Hz, HDR10', price: 18999, image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop', category: 'Displays', stock: 20, featured: true, created_at: new Date().toISOString() },
    { id: '6', name: 'USB-C Charger 65W', description: 'GaN fast charger', price: 1999, image_url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1200&auto=format&fit=crop', category: 'Power', stock: 80, featured: false, created_at: new Date().toISOString() },
    { id: '7', name: 'ANC Headphones', description: 'Hybrid ANC, 40h battery', price: 5999, image_url: 'https://images.unsplash.com/photo-1518443952243-9bf5f47b1e28?q=80&w=1200&auto=format&fit=crop', category: 'Audio', stock: 25, featured: true, created_at: new Date().toISOString() },
    { id: '8', name: 'Portable SSD 1TB', description: 'USB 3.2 Gen 2, 1000MB/s', price: 6499, image_url: 'https://images.unsplash.com/photo-1585295202928-c86146ffaacc?q=80&w=1200&auto=format&fit=crop', category: 'Storage', stock: 40, featured: false, created_at: new Date().toISOString() },
    { id: '9', name: 'Smartphone Case', description: 'Shockproof, MagSafe compatible', price: 799, image_url: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=1200&auto=format&fit=crop', category: 'Accessories', stock: 120, featured: false, created_at: new Date().toISOString() },
    { id: '10', name: 'Bluetooth Speaker', description: 'Water-resistant, 24h playtime', price: 2999, image_url: 'https://images.unsplash.com/photo-1585384109071-1c4b3e90d3c7?q=80&w=1200&auto=format&fit=crop', category: 'Audio', stock: 45, featured: false, created_at: new Date().toISOString() },
  ];

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name');

      if (error) throw error;

      const list = (data && data.length > 0) ? data : fallback;
      setProducts(list);

      const uniqueCategories = [...new Set(list.map(p => p.category) || [])];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error fetching products:', error);
      // on error also show fallback
      setProducts(fallback);
      setCategories([...new Set(fallback.map(p => p.category))]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">All Products</h1>
          <p className="text-blue-100">Browse our complete collection</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center space-x-2 flex-1">
            <Filter className="h-5 w-5 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2 flex-1">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mb-4 text-gray-600">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md h-96 animate-pulse">
                <div className="bg-gray-300 h-64 rounded-t-lg"></div>
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
