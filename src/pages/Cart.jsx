import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { toast } from "react-hot-toast";
import { Order } from "@/api/entities";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderForm, setOrderForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_address: '',
    payment_method: ''
  });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  };

  const updateCartItem = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeCartItem(id);
      return;
    }

    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeCartItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    toast.success('המוצר הוסר מהסל', {
      style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
    });
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal > 500 ? 0 : 30; // משלוח חינם מעל 500₪
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    
    if (!orderForm.customer_name.trim() || !orderForm.customer_phone.trim() || !orderForm.customer_address.trim()) {
      toast.error('אנא מלא את כל השדות הנדרשים', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // יצירת מספר הזמנה
      const orderNumber = `ORD-${Date.now()}`;
      
      // הכנת פריטי ההזמנה
      const orderItems = cartItems.map(item => ({
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      }));

      // יצירת ההזמנה
      await Order.create({
        order_number: orderNumber,
        customer_name: orderForm.customer_name,
        customer_phone: orderForm.customer_phone,
        customer_address: orderForm.customer_address,
        payment_method: orderForm.payment_method || 'לא צוין',
        items: orderItems,
        subtotal: calculateSubtotal(),
        shipping_cost: calculateShipping(),
        total_amount: calculateTotal(),
        status: 'חדש'
      });

      // ניקוי הסל
      clearCart();
      
      toast.success(`ההזמנה ${orderNumber} נשלחה בהצלחה!`, {
        duration: 5000,
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      
      // איפוס הטופס
      setOrderForm({
        customer_name: '',
        customer_phone: '',
        customer_address: '',
        payment_method: ''
      });
      setShowOrderForm(false);
      
    } catch (error) {
      toast.error('אירעה שגיאה בשליחת ההזמנה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      console.error('Error creating order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-green-100 to-amber-100 flex items-center justify-center"
          >
            <ShoppingBag className="w-16 h-16 text-green-600" />
          </motion.div>
          
          <h1 className="hebrew-font text-3xl font-bold text-gray-800 mb-4">
            הסל ריק
          </h1>
          <p className="hebrew-font text-gray-600 mb-8">
            הוסף מוצרים מהחנות כדי להתחיל
          </p>
          
          <Link to={createPageUrl("Home")}>
            <Button className="hebrew-font bg-green-600 hover:bg-green-700 px-8 py-3">
              <ArrowRight className="w-5 h-5 ml-2" />
              חזור לחנות
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 hebrew-font">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">סל הקניות</h1>
        <p className="text-gray-600">סקור את המוצרים שלך לפני ההזמנה</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* רשימת המוצרים */}
        <div className="lg:col-span-2">
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>המוצרים שלי ({cartItems.length})</span>
                <Button
                  variant="ghost"
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 ml-1" />
                  רוקן סל
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    {/* תמונה */}
                    <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-amber-50 rounded-lg overflow-hidden flex-shrink-0">
                      {item.image_url ? (
                        <img 
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          📦
                        </div>
                      )}
                    </div>

                    {/* פרטי המוצר */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                      <p className="text-green-600 font-medium">₪{item.price}</p>
                    </div>

                    {/* בקרת כמות */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateCartItem(item.id, item.quantity - 1)}
                        className="w-8 h-8"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-12 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateCartItem(item.id, item.quantity + 1)}
                        className="w-8 h-8"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* סה"כ ומחיקה */}
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg text-gray-800">
                        ₪{(item.price * item.quantity).toFixed(0)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeCartItem(item.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        {/* סיכום ההזמנה */}
        <div>
          <Card className="shadow-lg border-0 sticky top-24">
            <CardHeader>
              <CardTitle>סיכום הזמנה</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>סכום ביניים:</span>
                <span>₪{calculateSubtotal()}</span>
              </div>
              <div className="flex justify-between">
                <span>משלוח:</span>
                <span className={calculateShipping() === 0 ? 'text-green-600' : ''}>
                  {calculateShipping() === 0 ? 'חינם!' : `₪${calculateShipping()}`}
                </span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>סה"כ:</span>
                <span>₪{calculateTotal()}</span>
              </div>
              
              {calculateShipping() > 0 && (
                <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                  קנה עוד ₪{500 - calculateSubtotal()} וקבל משלוח חינם!
                </p>
              )}

              <Button
                onClick={() => setShowOrderForm(!showOrderForm)}
                className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
                size="lg"
              >
                {showOrderForm ? 'הסתר טופס' : 'המשך להזמנה'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* טופס הזמנה */}
      <AnimatePresence>
        {showOrderForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-8"
          >
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>פרטי ההזמנה</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleOrderSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        שם מלא *
                      </label>
                      <Input
                        value={orderForm.customer_name}
                        onChange={(e) => setOrderForm({...orderForm, customer_name: e.target.value})}
                        placeholder="הכנס שם מלא"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        מספר טלפון *
                      </label>
                      <Input
                        value={orderForm.customer_phone}
                        onChange={(e) => setOrderForm({...orderForm, customer_phone: e.target.value})}
                        placeholder="05X-XXXXXXX"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      כתובת מלאה למשלוח *
                    </label>
                    <Textarea
                      value={orderForm.customer_address}
                      onChange={(e) => setOrderForm({...orderForm, customer_address: e.target.value})}
                      placeholder="רחוב, מספר בית, עיר, מיקוד"
                      rows={3}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      אמצעי תשלום מועדף
                    </label>
                    <Textarea
                      value={orderForm.payment_method}
                      onChange={(e) => setOrderForm({...orderForm, payment_method: e.target.value})}
                      placeholder="לדוגמה: מזומן, העברה בנקאית, אשראי..."
                      rows={2}
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowOrderForm(false)}
                      className="flex-1"
                    >
                      בטל
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      {isSubmitting ? 'שולח...' : 'אשר הזמנה'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}