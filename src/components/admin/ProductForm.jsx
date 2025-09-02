import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadFile } from "@/api/integrations";
import { Upload, X } from "lucide-react";
import { toast } from "react-hot-toast";

export default function ProductForm({ product, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || '',
    price: product?.price || '',
    description: product?.description || '',
    image_url: product?.image_url || '',
    is_active: product?.is_active ?? true
  });
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ["אתרוג", "לולב", "הדס", "ערבה"];

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // בדיקת גודל קובץ (מקסימום 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('הקובץ גדול מדי (מקסימום 5MB)', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      return;
    }

    // בדיקת סוג קובץ
    if (!file.type.startsWith('image/')) {
      toast.error('ניתן להעלות רק קבצי תמונה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      return;
    }

    setIsUploading(true);
    try {
      const result = await UploadFile({ file });
      setFormData({ ...formData, image_url: result.file_url });
      toast.success('התמונה הועלתה בהצלחה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    } catch (error) {
      toast.error('שגיאה בהעלאת התמונה', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.category || !formData.price) {
      toast.error('אנא מלא את כל השדות הנדרשים', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      return;
    }

    if (parseFloat(formData.price) <= 0) {
      toast.error('המחיר חייב להיות גדול מאפס', {
        style: { direction: 'rtl', fontFamily: 'Assistant, sans-serif' }
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onSave({
        ...formData,
        price: parseFloat(formData.price)
      });
    } catch (error) {
      // onSave מטפל בשגיאות
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-xl border-0">
      <CardHeader>
        <CardTitle className="hebrew-font">
          {product ? 'עריכת מוצר' : 'הוספת מוצר חדש'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* תמונת המוצר */}
          <div className="space-y-2">
            <label className="hebrew-font block text-sm font-medium text-gray-700">
              תמונת המוצר
            </label>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                {formData.image_url ? (
                  <img
                    src={formData.image_url}
                    alt="תמונת המוצר"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl text-gray-400">
                    📦
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isUploading}
                    className="w-full hebrew-font"
                    asChild
                  >
                    <span>
                      <Upload className="w-4 h-4 ml-2" />
                      {isUploading ? 'מעלה...' : 'בחר תמונה'}
                    </span>
                  </Button>
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  JPG, PNG או WEBP (מקסימום 5MB)
                </p>
              </div>

              {formData.image_url && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setFormData({ ...formData, image_url: '' })}
                  className="text-red-500 hover:bg-red-50"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* שם המוצר */}
            <div className="space-y-2">
              <label className="hebrew-font block text-sm font-medium text-gray-700">
                שם המוצר *
              </label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="הכנס שם המוצר"
                maxLength={50}
                required
              />
            </div>

            {/* קטגוריה */}
            <div className="space-y-2">
              <label className="hebrew-font block text-sm font-medium text-gray-700">
                קטגוריה *
              </label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="בחר קטגוריה" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* מחיר */}
          <div className="space-y-2">
            <label className="hebrew-font block text-sm font-medium text-gray-700">
              מחיר (₪) *
            </label>
            <Input
              type="number"
              min="0"
              step="0.01"
              max="9999"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="0.00"
              required
            />
          </div>

          {/* תיאור */}
          <div className="space-y-2">
            <label className="hebrew-font block text-sm font-medium text-gray-700">
              תיאור המוצר
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="הכנס תיאור קצר למוצר..."
              maxLength={200}
              rows={3}
            />
            <p className="text-xs text-gray-500">
              {formData.description.length}/200 תווים
            </p>
          </div>

          {/* כפתורי פעולה */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="hebrew-font flex-1"
            >
              בטל
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || isUploading}
              className="hebrew-font flex-1 bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? 'שומר...' : product ? 'עדכן מוצר' : 'הוסף מוצר'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}