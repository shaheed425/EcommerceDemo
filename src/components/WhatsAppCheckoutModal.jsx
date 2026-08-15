import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, MessageCircle, User, Phone, MapPin, CreditCard, FileText } from 'lucide-react';

export const WhatsAppCheckoutModal = () => {
  const {
    isCheckoutModalOpen,
    setIsCheckoutModalOpen,
    cartItems,
    singleItemCheckout,
    setSingleItemCheckout,
    sendWhatsAppOrder,
    storeSettings
  } = useContext(ShopContext);

  if (!isCheckoutModalOpen) return null;

  const itemsToProcess = singleItemCheckout || cartItems;
  const processSubtotal = itemsToProcess.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const processShipping = processSubtotal >= storeSettings.freeShippingMinAmount ? 0 : 99;
  const processTotal = processSubtotal + processShipping;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'Cash on Delivery (COD)',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.phone.trim() || formData.phone.trim().length < 10)
      newErrors.phone = 'Enter valid 10-digit phone number';
    if (!formData.address.trim()) newErrors.address = 'Delivery Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    sendWhatsAppOrder({
      customerDetails: formData,
      itemsToOrder: itemsToProcess,
    });
  };

  const handleClose = () => {
    setIsCheckoutModalOpen(false);
    setSingleItemCheckout(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
      
      <div
        className="relative w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden my-6 border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          color: 'var(--text-primary)'
        }}
      >
        
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
              <MessageCircle className="w-5 h-5 fill-emerald-500/20" />
            </div>
            <div>
              <h3 className="text-lg font-black" style={{ fontFamily: 'var(--font-heading)' }}>WhatsApp Checkout</h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Enter details to send order via WhatsApp</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full border transition-colors"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Summary Box */}
          <div className="p-4 rounded-2xl border space-y-1.5" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}>
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Ordering <span style={{ color: 'var(--accent-brand)' }}>{itemsToProcess.length} item(s)</span></span>
              <span className="text-sm font-black text-emerald-500">
                {storeSettings.currencySymbol}{processTotal.toLocaleString()}
              </span>
            </div>
            <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
              {itemsToProcess.map((i) => `${i.product.name} (x${i.quantity})`).join(', ')}
            </div>
          </div>

          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-xs font-bold flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-emerald-500" /> Full Name *
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: errors.name ? '#ef4444' : 'var(--border-default)',
                color: 'var(--text-primary)'
              }}
            />
            {errors.name && <p className="text-[11px] text-rose-500 font-semibold">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <label className="text-xs font-bold flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-500" /> WhatsApp Mobile Number *
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="10-digit mobile number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: errors.phone ? '#ef4444' : 'var(--border-default)',
                color: 'var(--text-primary)'
              }}
            />
            {errors.phone && <p className="text-[11px] text-rose-500 font-semibold">{errors.phone}</p>}
          </div>

          {/* Address */}
          <div className="space-y-1">
            <label className="text-xs font-bold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-500" /> Street Address / Landmark *
            </label>
            <textarea
              name="address"
              rows={2}
              placeholder="Full delivery street address..."
              value={formData.address}
              onChange={handleChange}
              className="w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: errors.address ? '#ef4444' : 'var(--border-default)',
                color: 'var(--text-primary)'
              }}
            />
            {errors.address && <p className="text-[11px] text-rose-500 font-semibold">{errors.address}</p>}
          </div>

          {/* City & Pincode */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold">City / Town *</label>
              <input
                type="text"
                name="city"
                placeholder="e.g. Kochi / Mumbai"
                value={formData.city}
                onChange={handleChange}
                className="w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: errors.city ? '#ef4444' : 'var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              />
              {errors.city && <p className="text-[11px] text-rose-500 font-semibold">{errors.city}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold">Pincode *</label>
              <input
                type="text"
                name="pincode"
                placeholder="6-digit pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: errors.pincode ? '#ef4444' : 'var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              />
              {errors.pincode && <p className="text-[11px] text-rose-500 font-semibold">{errors.pincode}</p>}
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-1">
            <label className="text-xs font-bold flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-emerald-500" /> Preferred Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setFormData((p) => ({ ...p, paymentMethod: 'Cash on Delivery (COD)' }))}
                className="py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-left"
                style={{
                  backgroundColor: formData.paymentMethod === 'Cash on Delivery (COD)' ? 'var(--accent)' : 'var(--bg-muted)',
                  color: formData.paymentMethod === 'Cash on Delivery (COD)' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  borderColor: formData.paymentMethod === 'Cash on Delivery (COD)' ? 'var(--accent)' : 'var(--border-default)',
                }}
              >
                💵 Cash on Delivery (COD)
              </button>
              <button
                type="button"
                onClick={() => setFormData((p) => ({ ...p, paymentMethod: 'UPI / Online Payment' }))}
                className="py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-left"
                style={{
                  backgroundColor: formData.paymentMethod === 'UPI / Online Payment' ? 'var(--accent)' : 'var(--bg-muted)',
                  color: formData.paymentMethod === 'UPI / Online Payment' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  borderColor: formData.paymentMethod === 'UPI / Online Payment' ? 'var(--accent)' : 'var(--border-default)',
                }}
              >
                💳 UPI / GPay / Online
              </button>
            </div>
          </div>

          {/* Special Notes */}
          <div className="space-y-1">
            <label className="text-xs font-bold flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-400" /> Instructions (Optional)
            </label>
            <input
              type="text"
              name="notes"
              placeholder="e.g. Call before delivery"
              value={formData.notes}
              onChange={handleChange}
              className="w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)'
              }}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950/20" />
              <span>Confirm &amp; Send Order via WhatsApp</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
