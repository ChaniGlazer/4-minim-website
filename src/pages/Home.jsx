import React, { useState, useEffect } from "react";
import { Product } from "@/api/entities";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import Hero from "../components/Hero";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("הכל");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (activeCategory === "הכל") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(product => product.category === activeCategory));
    }
  }, [products, activeCategory]);

  const loadProducts = async () => {
    try {
      const data = await Product.filter({ is_active: true }, '-created_date');
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        quantity: 1
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // שליחת אירוע לעדכון מונה הסל
    window.dispatchEvent(new Event('cartUpdated'));
    
    toast.success(`${product.name} נוסף לסל!`, {
      duration: 2000,
      style: {
        fontFamily: 'Assistant, sans-serif',
        direction: 'rtl'
      }
    });
  };

  const categories = ["הכל", "אתרוג", "לולב", "הדס", "ערבה"];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="text-gray-600 hebrew-font">טוען מוצרים...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hebrew-font">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CategoryFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard 
                product={product}
                onAddToCart={addToCart}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              לא נמצאו מוצרים
            </h3>
            <p className="text-gray-500">
              נסה לבחור קטגוריה אחרת או חזור לקטגורית "הכל"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}