import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/api/entities";
import { Order } from "@/api/entities";
import { Package, ShoppingBag, TrendingUp, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminStats() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    activeProducts: 0,
    recentOrders: [],
    topCategories: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [products, orders] = await Promise.all([
        Product.list(),
        Order.list('-created_date')
      ]);

      const activeProducts = products.filter(p => p.is_active).length;
      const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0);
      
      // קטגוריות מובילות
      const categoryCount = {};
      products.forEach(product => {
        if (product.is_active) {
          categoryCount[product.category] = (categoryCount[product.category] || 0) + 1;
        }
      });
      
      const topCategories = Object.entries(categoryCount)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 4);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue,
        activeProducts,
        recentOrders: orders.slice(0, 5),
        topCategories
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* כרטיסי סטטיסטיקות */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-lg border-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="hebrew-font text-sm font-medium">סה"כ מוצרים</CardTitle>
              <Package className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
              <p className="text-xs opacity-80">
                {stats.activeProducts} פעילים
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="shadow-lg border-0 bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="hebrew-font text-sm font-medium">סה"כ הזמנות</CardTitle>
              <ShoppingBag className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
              <p className="text-xs opacity-80">
                כל הזמנים
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="shadow-lg border-0 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="hebrew-font text-sm font-medium">סה"כ הכנסות</CardTitle>
              <DollarSign className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₪{stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs opacity-80">
                כל הזמנים
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-lg border-0 bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="hebrew-font text-sm font-medium">ממוצע הזמנה</CardTitle>
              <TrendingUp className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₪{stats.totalOrders > 0 ? Math.round(stats.totalRevenue / stats.totalOrders) : 0}
              </div>
              <p className="text-xs opacity-80">
                לכל הזמנה
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* הזמנות אחרונות */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="hebrew-font">הזמנות אחרונות</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <div className="font-medium hebrew-font">{order.customer_name}</div>
                    <div className="text-sm text-gray-500">{order.order_number}</div>
                  </div>
                  <div className="text-left">
                    <div className="font-bold">₪{order.total_amount}</div>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      order.status === 'חדש' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'בטיפול' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'נשלח' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {order.status}
                    </div>
                  </div>
                </motion.div>
              ))}
              {stats.recentOrders.length === 0 && (
                <p className="text-gray-500 text-center py-4 hebrew-font">
                  אין הזמנות עדיין
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* קטגוריות מובילות */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="hebrew-font">קטגוריות מובילות</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topCategories.map(([category, count], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <span className="hebrew-font font-medium">{category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${(count / stats.activeProducts) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold">{count}</span>
                  </div>
                </motion.div>
              ))}
              {stats.topCategories.length === 0 && (
                <p className="text-gray-500 text-center py-4 hebrew-font">
                  אין מוצרים פעילים
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}