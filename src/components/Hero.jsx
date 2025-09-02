import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Leaf, Gift } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-l from-green-700 via-green-600 to-green-800 text-white overflow-hidden">
      {/* רקע דקורטיביקרטי */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-amber-300 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white rounded-full"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span className="hebrew-font font-medium">איכות פרימיום לחג הסוכות</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold hebrew-font mb-6">
              ארבעת המינים
              <span className="block text-amber-300 mt-2">המשובחים</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-green-100 hebrew-font max-w-3xl mx-auto leading-relaxed">
              מבחר יוקרתי של אתרוגים, לולבים, הדסים וערבות באיכות מעולה
              <br className="hidden md:block" />
              עם משלוח מהיר לכל הארץ
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
              <Leaf className="w-6 h-6 text-amber-300" />
              <span className="hebrew-font font-medium">בחירה קפדנית</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
              <Gift className="w-6 h-6 text-amber-300" />
              <span className="hebrew-font font-medium">משלוח מהיר</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
          >
            {[
              { emoji: "🍋", name: "אתרוגים" },
              { emoji: "🌿", name: "לולבים" },
              { emoji: "🍃", name: "הדסים" },
              { emoji: "🌾", name: "ערבות" }
            ].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{item.emoji}</div>
                <div className="hebrew-font font-medium">{item.name}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}