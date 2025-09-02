import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  const getCategoryEmoji = (category) => {
    const emojiMap = {
      "הכל": "🏪",
      "אתרוג": "🍋",
      "לולב": "🌿",
      "הדס": "🍃", 
      "ערבה": "🌾"
    };
    return emojiMap[category] || "📦";
  };

  return (
    <div className="mb-8">
      <h2 className="hebrew-font text-2xl font-bold text-center text-gray-800 mb-6">
        בחר קטגוריה
      </h2>
      
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <motion.div
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => onCategoryChange(category)}
              className={`
                hebrew-font px-6 py-3 rounded-full border-2 transition-all duration-200 
                ${activeCategory === category
                  ? 'bg-green-600 hover:bg-green-700 text-white border-green-600 shadow-lg'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-green-200 hover:border-green-300'
                }
              `}
            >
              <span className="text-lg mr-2">{getCategoryEmoji(category)}</span>
              {category}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}