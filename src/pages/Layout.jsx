

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ShoppingCart, Settings, Home, Package } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [cartCount, setCartCount] = React.useState(0);

  React.useEffect(() => {
    // עדכון מונה הסל
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    };
    
    updateCartCount();
    
    // האזנה לשינויים בסל
    const handleStorageChange = () => updateCartCount();
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdated', updateCartCount);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, [location]);

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50">
      <style>
        {`
          :root {
            --forest-green: #2E7D32;
            --golden: #FFB300;
            --cream: #FAFAFA;
            --text-dark: #333333;
          }
          
          * {
            font-family: 'Assistant', -apple-system, BlinkMacSystemFont, sans-serif;
          }
          
          .hebrew-font {
            font-family: 'Assistant', 'Rubik', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `}
      </style>

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-green-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* לוגו */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-green-800 hebrew-font">ארבעת המינים</h1>
                <p className="text-xs text-green-600 hebrew-font">איכות מעולה לסוכות</p>
              </div>
            </Link>

            {/* ניווט */}
            <nav className="flex items-center gap-4">
              <Link 
                to={createPageUrl("Home")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 hebrew-font ${
                  location.pathname === createPageUrl("Home") 
                    ? 'bg-green-100 text-green-700 shadow-sm' 
                    : 'text-gray-600 hover:bg-green-50 hover:text-green-600'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">חנות</span>
              </Link>
              
              <Link 
                to={createPageUrl("Cart")}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 hebrew-font ${
                  location.pathname === createPageUrl("Cart") 
                    ? 'bg-amber-100 text-amber-700 shadow-sm' 
                    : 'text-gray-600 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">סל קניות</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-md">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link 
                to={createPageUrl("Admin")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 hebrew-font ${
                  location.pathname.includes("Admin") 
                    ? 'bg-blue-100 text-blue-700 shadow-sm' 
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">ניהול</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* תוכן העמוד */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-green-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold hebrew-font mb-2">ארבעת המינים</h3>
            <p className="text-green-200 hebrew-font text-sm">
              איכות מעולה, משלוח מהיר ושירות אמין לכל הארץ
            </p>
            <p className="text-green-300 text-xs mt-4">
              © 2024 כל הזכויות שמורות
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

