import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/api/entities";
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import ProductForm from "./ProductForm";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await Product.list('-created_date');
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProduct = async (productData) => {
    try {
      if (editingProduct) {
        await Product.update(editingProduct.id, productData);
        toast.success('המוצר עודכן בהצלחה', {
          style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
        });
      } else {
        await Product.create(productData);
        toast.success('המוצר נוסף בהצלחה', {
          style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
        });
      }
      
      setShowForm(false);
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      toast.error('אירעה שגיאה בשמירת המוצר', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    }
  };

  const toggleProductStatus = async (product) => {
    try {
      await Product.update(product.id, { ...product, is_active: !product.is_active });
      toast.success(`המוצר ${product.is_active ? 'הוסתר' : 'הופעל'} בהצלחה`, {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      loadProducts();
    } catch (error) {
      toast.error('אירעה שגיאה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    }
  };

  const deleteProduct = async (product) => {
    if (!confirm(`האם אתה בטוח שברצונך למחוק את "${product.name}"?`)) {
      return;
    }
    
    try {
      await Product.delete(product.id);
      toast.success('המוצר נמחק בהצלחה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      loadProducts();
    } catch (error) {
      toast.error('אירעה שגיאה במחיקת המוצר', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="hebrew-font text-2xl font-bold text-gray-800">ניהול מוצרים</h2>
          <p className="hebrew-font text-gray-600">נהל את מלאי החנות</p>
        </div>
        <Button
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
          className="hebrew-font bg-green-600 hover:bg-green-700"
        >
          <Plus className="w-4 h-4 ml-2" />
          הוסף מוצר
        </Button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ProductForm
              product={editingProduct}
              onSave={handleSaveProduct}
              onCancel={() => {
                setShowForm(false);
                setEditingProduct(null);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6">
        {products.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <span className="text-4xl">📦</span>
              </div>
              <h3 className="hebrew-font text-lg font-semibold text-gray-700 mb-2">
                אין מוצרים עדיין
              </h3>
              <p className="hebrew-font text-gray-500 mb-4">
                התחל בהוספת המוצר הראשון שלך
              </p>
              <Button
                onClick={() => setShowForm(true)}
                className="hebrew-font bg-green-600 hover:bg-green-700"
              >
                הוסף מוצר ראשון
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`shadow-lg border-0 ${!product.is_active ? 'opacity-60' : ''}`}>
                  <CardContent className="p-0">
                    <div className="relative aspect-square bg-gradient-to-br from-green-50 to-amber-50">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">
                          📦
                        </div>
                      )}
                      
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Button
                          size="icon"
                          variant="secondary"
                          onClick={() => toggleProductStatus(product)}
                          className="w-8 h-8 bg-white/90 hover:bg-white"
                        >
                          {product.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="hebrew-font font-semibold text-lg mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                      <p className="hebrew-font font-bold text-green-600 text-xl mb-4">₪{product.price}</p>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingProduct(product);
                            setShowForm(true);
                          }}
                          className="flex-1"
                        >
                          <Edit2 className="w-4 h-4 ml-1" />
                          עריכה
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteProduct(product)}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}