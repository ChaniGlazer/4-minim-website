import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, LogOut, Package, ShoppingBag, BarChart3 } from "lucide-react";
import { toast } from "react-hot-toast";
import AdminProducts from "../components/admin/AdminProducts";
import AdminOrders from "../components/admin/AdminOrders";
import AdminStats from "../components/admin/AdminStats";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // בדיקה אם המשתמש כבר מחובר
    const adminSession = localStorage.getItem('admin_session');
    const sessionTime = localStorage.getItem('admin_session_time');
    
    if (adminSession && sessionTime) {
      const timeElapsed = Date.now() - parseInt(sessionTime);
      if (timeElapsed < 30 * 60 * 1000) { // 30 דקות
        setIsAuthenticated(true);
      } else {
        // Session פג תוקף
        localStorage.removeItem('admin_session');
        localStorage.removeItem('admin_session_time');
      }
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // סימולציה של זמן אימות
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (password === '325916039') {
      localStorage.setItem('admin_session', 'true');
      localStorage.setItem('admin_session_time', Date.now().toString());
      setIsAuthenticated(true);
      toast.success('התחברת בהצלחה למערכת הניהול', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    } else {
      toast.error('סיסמה שגויה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    }
    
    setIsLoading(false);
    setPassword('');
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    localStorage.removeItem('admin_session_time');
    setIsAuthenticated(false);
    toast.success('התנתקת מהמערכת', {
      style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="hebrew-font text-2xl text-gray-800">
              כניסה למערכת הניהול
            </CardTitle>
            <p className="hebrew-font text-gray-600 text-sm">
              הכנס סיסמה כדי לגשת לפאנל הניהול
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="hebrew-font block text-sm font-medium text-gray-700 mb-2">
                  סיסמה
                </label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="הכנס סיסמה"
                  required
                  className="text-center"
                />
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="hebrew-font w-full bg-blue-600 hover:bg-blue-700 py-6"
              >
                {isLoading ? 'מתחבר...' : 'התחבר'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 hebrew-font">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            מערכת ניהול החנות
          </h1>
          <p className="text-gray-600">נהל מוצרים, הזמנות ועקוב אחר הביצועים</p>
        </div>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50"
        >
          <LogOut className="w-4 h-4" />
          התנתק
        </Button>
      </div>

      <Tabs defaultValue="stats" className="space-y-6">
        <TabsList className="grid w-full lg:w-auto lg:inline-grid grid-cols-3 bg-gray-100">
          <TabsTrigger value="stats" className="hebrew-font flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            סטטיסטיקות
          </TabsTrigger>
          <TabsTrigger value="products" className="hebrew-font flex items-center gap-2">
            <Package className="w-4 h-4" />
            מוצרים
          </TabsTrigger>
          <TabsTrigger value="orders" className="hebrew-font flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            הזמנות
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stats">
          <AdminStats />
        </TabsContent>

        <TabsContent value="products">
          <AdminProducts />
        </TabsContent>

        <TabsContent value="orders">
          <AdminOrders />
        </TabsContent>
      </Tabs>
    </div>
  );
}