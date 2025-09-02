import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Plus, Check } from "lucide-react";

export default function ProductCard({ product, onAddToCart }) {
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    // סימולציה של זמן טעינה קטן לחוויית משתמש טובה יותר
    await new Promise(resolve => setTimeout(resolve, 300));
    
    onAddToCart(product);
    setIsAdding(false);
    setIsAdded(true);
    
    // איפוס מצב "נוסף" אחרי 2 שניות
    setTimeout(() => setIsAdded(false), 2000);
  };

  const getCategoryEmoji = (category) => {
    const emojiMap = {
      "אתרוג": "🍋",
      "לולב": "🌿", 
      "הדס": "🍃",
      "ערבה": "🌾"
    };
    return emojiMap[category] || "📦";
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
        <CardContent className="p-0">
          {/* תמונת המוצר */}
          <div className="relative aspect-square bg-gradient-to-br from-green-50 to-amber-50 overflow-hidden">
            {product.image_url ? (
              <img 
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl opacity-60">
                  {getCategoryEmoji(product.category)}
                </span>
              </div>
            )}
            
            {/* תווית קטגוריה */}
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-md">
              <span className="text-xs font-medium hebrew-font text-green-700">
                {product.category}
              </span>
            </div>
          </div>

          {/* פרטי המוצר */}
          <div className="p-6">
            <h3 className="hebrew-font font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
              {product.name}
            </h3>
            
            {product.description && (
              <p className="hebrew-font text-sm text-gray-600 mb-4 line-clamp-2">
                {product.description}
              </p>
            )}

            <div className="flex items-center justify-between">
              {/* מחיר */}
              <div className="flex items-center gap-1">
                <span className="hebrew-font text-2xl font-bold text-green-700">
                  ₪{product.price}
                </span>
              </div>

              {/* כפתור הוספה לסל */}
              <Button
                onClick={handleAddToCart}
                disabled={isAdding || isAdded}
                className={`
                  hebrew-font font-medium shadow-md hover:shadow-lg transition-all duration-200
                  ${isAdded 
                    ? 'bg-green-600 hover:bg-green-600 text-white' 
                    : 'bg-amber-500 hover:bg-amber-600 text-white'
                  }
                `}
              >
                {isAdding ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.div>
                ) : isAdded ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    נוסף!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    הוסף לסל
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}