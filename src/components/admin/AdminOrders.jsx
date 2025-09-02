import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Order } from "@/api/entities";
import { Phone, MapPin, CreditCard, Package, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import OrderDetails from "./OrderDetails";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('הכל');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await Order.list('-created_date');
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const order = orders.find(o => o.id === orderId);
      await Order.update(orderId, { ...order, status: newStatus });
      
      toast.success(`סטטוס ההזמנה עודכן ל"${newStatus}"`, {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      
      loadOrders();
    } catch (error) {
      toast.error('שגיאה בעדכון סטטוס ההזמנה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'חדש': 'bg-blue-100 text-blue-800 border-blue-200',
      'בטיפול': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'נשלח': 'bg-purple-100 text-purple-800 border-purple-200',
      'הושלם': 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const filteredOrders = statusFilter === 'הכל' 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  const statuses = ['הכל', 'חדש', 'בטיפול', 'נשלח', 'הושלם'];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="hebrew-font text-2xl font-bold text-gray-800">ניהול הזמנות</h2>
          <p className="hebrew-font text-gray-600">עקוב ונהל את הזמנות הלקוחות</p>
        </div>

        {/* סינון לפי סטטוס */}
        <div className="flex gap-2 flex-wrap">
          {statuses.map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              onClick={() => setStatusFilter(status)}
              className={`hebrew-font text-sm ${
                statusFilter === status 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'hover:bg-green-50'
              }`}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="hebrew-font text-lg font-semibold text-gray-700 mb-2">
              {statusFilter === 'הכל' ? 'אין הזמנות עדיין' : `אין הזמנות בסטטוס "${statusFilter}"`}
            </h3>
            <p className="hebrew-font text-gray-500">
              {statusFilter === 'הכל' 
                ? 'ההזמנות יופיעו כאן כשלקוחות יבצעו רכישות'
                : 'נסה לבחור סטטוס אחר או "הכל"'
              }
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-200">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    {/* פרטי ההזמנה */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="hebrew-font text-lg font-semibold text-gray-800">
                          הזמנה #{order.order_number}
                        </h3>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span className="hebrew-font">{order.customer_name}</span>
                          <span className="text-gray-400">•</span>
                          <span>{order.customer_phone}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-600">
                          <Package className="w-4 h-4" />
                          <span className="hebrew-font">
                            {order.items?.length} פריטים
                          </span>
                          <span className="text-gray-400">•</span>
                          <span className="font-semibold text-green-600">
                            ₪{order.total_amount}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-start gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="hebrew-font">{order.customer_address}</span>
                      </div>
                    </div>

                    {/* פעולות */}
                    <div className="flex flex-col gap-2 w-full lg:w-auto">
                      <Button
                        variant="outline"
                        onClick={() => setSelectedOrder(order)}
                        className="hebrew-font w-full lg:w-auto"
                      >
                        <Eye className="w-4 h-4 ml-2" />
                        פרטים מלאים
                      </Button>
                      
                      {/* שינוי סטטוס */}
                      <div className="flex gap-1 flex-wrap">
                        {['חדש', 'בטיפול', 'נשלח', 'הושלם'].map((status) => (
                          <Button
                            key={status}
                            variant={order.status === status ? "default" : "ghost"}
                            size="sm"
                            onClick={() => updateOrderStatus(order.id, status)}
                            className={`hebrew-font text-xs ${
                              order.status === status 
                                ? 'bg-green-600 hover:bg-green-700 cursor-default' 
                                : 'hover:bg-gray-100'
                            }`}
                            disabled={order.status === status}
                          >
                            {status}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* מודל פרטי הזמנה */}
      <AnimatePresence>
        {selectedOrder && (
          <OrderDetails
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
            onStatusUpdate={updateOrderStatus}
          />
        )}
      </AnimatePresence>
    </div>
  );
}