import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Phone, MapPin, CreditCard, Package, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function OrderDetails({ order, onClose, onStatusUpdate }) {
  const getStatusColor = (status) => {
    const colors = {
      'חדש': 'bg-blue-100 text-blue-800 border-blue-200',
      'בטיפול': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'נשלח': 'bg-purple-100 text-purple-800 border-purple-200',
      'הושלם': 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const handleStatusChange = (newStatus) => {
    onStatusUpdate(order.id, newStatus);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
      >
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <div>
            <CardTitle className="hebrew-font text-xl">
              פרטי הזמנה #{order.order_number}
            </CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={getStatusColor(order.status)}>
                {order.status}
              </Badge>
              <span className="text-sm text-gray-500">
                <Calendar className="w-4 h-4 inline ml-1" />
                {format(new Date(order.created_date), 'dd/MM/yyyy HH:mm')}
              </span>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {/* פרטי לקוח */}
          <div className="space-y-4">
            <h3 className="hebrew-font font-semibold text-lg border-b pb-2">פרטי הלקוח</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="hebrew-font font-medium">{order.customer_name}</p>
                  <p className="text-gray-600">{order.customer_phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="hebrew-font font-medium">כתובת משלוח:</p>
                  <p className="text-gray-600">{order.customer_address}</p>
                </div>
              </div>
            </div>

            {order.payment_method && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="hebrew-font font-medium">אמצעי תשלום:</p>
                  <p className="text-gray-600">{order.payment_method}</p>
                </div>
              </div>
            )}
          </div>

          {/* פרטי הזמנה */}
          <div className="space-y-4">
            <h3 className="hebrew-font font-semibold text-lg border-b pb-2">פריטים בהזמנה</h3>
            
            <div className="space-y-3">
              {order.items?.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <p className="hebrew-font font-medium">{item.product_name}</p>
                      <p className="text-sm text-gray-500">
                        ₪{item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="hebrew-font font-bold">₪{item.total}</p>
                </div>
              ))}
            </div>
          </div>

          {/* סיכום הזמנה */}
          <div className="space-y-4">
            <h3 className="hebrew-font font-semibold text-lg border-b pb-2">סיכום תשלום</h3>
            
            <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="hebrew-font">סכום ביניים:</span>
                <span>₪{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="hebrew-font">משלוח:</span>
                <span>{order.shipping_cost > 0 ? `₪${order.shipping_cost}` : 'חינם'}</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <span className="hebrew-font">סה"כ:</span>
                <span>₪{order.total_amount}</span>
              </div>
            </div>
          </div>

          {/* שינוי סטטוס */}
          <div className="space-y-4">
            <h3 className="hebrew-font font-semibold text-lg border-b pb-2">עדכן סטטוס</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['חדש', 'בטיפול', 'נשלח', 'הושלם'].map((status) => (
                <Button
                  key={status}
                  variant={order.status === status ? "default" : "outline"}
                  onClick={() => handleStatusChange(status)}
                  className={`hebrew-font ${
                    order.status === status 
                      ? 'bg-green-600 hover:bg-green-700 cursor-default' 
                      : ''
                  }`}
                  disabled={order.status === status}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </motion.div>
    </motion.div>
  );
}