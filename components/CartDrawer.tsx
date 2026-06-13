import React, { useState, useEffect } from 'react';
import { CafeOrder, OrderItem, getStoredUser } from '../mockData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onOpenAuth }) => {
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [tableNumber, setTableNumber] = useState('طاولة 4 (بجانب النافذة)');
  const [orderNotes, setOrderNotes] = useState('');
  
  // Checkout simulation states
  const [step, setStep] = useState<'cart' | 'checking_out' | 'success'>('cart');
  const [loadingMsg, setLoadingMsg] = useState('');
  const [createdOrder, setCreatedOrder] = useState<CafeOrder | null>(null);

  // Load cart items from localStorage on mount and open
  useEffect(() => {
    loadCart();

    const handleAddToCart = (e: Event) => {
      const customEvent = e as CustomEvent;
      const itemToAdd = customEvent.detail;
      
      setCartItems(prev => {
        const existing = prev.find(i => i.id === itemToAdd.id);
        let updated: OrderItem[] = [];
        const numericPrice = parseInt(itemToAdd.price.replace(/,/g, '').replace(/\D/g, '')) || 40000;

        if (existing) {
          updated = prev.map(i => i.id === itemToAdd.id ? { ...i, quantity: i.quantity + 1 } : i);
        } else {
          updated = [...prev, {
            id: itemToAdd.id,
            name: itemToAdd.name,
            price: itemToAdd.price,
            priceNumeric: numericPrice,
            quantity: 1,
            image: itemToAdd.image
          }];
        }
        localStorage.setItem('khayal_cart', JSON.stringify(updated));
        
        // Dispatch sound or pulse effect
        window.dispatchEvent(new Event('khayal_cart_pulsate'));
        return updated;
      });
    };

    window.addEventListener('khayal_add_item_to_cart', handleAddToCart);
    return () => {
      window.removeEventListener('khayal_add_item_to_cart', handleAddToCart);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      loadCart();
      setStep('cart');
    }
  }, [isOpen]);

  const loadCart = () => {
    const raw = localStorage.getItem('khayal_cart');
    if (raw) {
      setCartItems(JSON.parse(raw));
    } else {
      setCartItems([]);
    }
  };

  const handleUpdateQty = (id: string, delta: number) => {
    const updated = cartItems.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as OrderItem[];

    setCartItems(updated);
    localStorage.setItem('khayal_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('khayal_cart_pulsate'));
  };

  const handleRemove = (id: string) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem('khayal_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('khayal_cart_pulsate'));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + (item.priceNumeric * item.quantity), 0);
  };

  const currentSubtotal = calculateSubtotal();
  const serviceFee = currentSubtotal > 0 ? 5000 : 0; // Fixed Aleppo service fee
  const grandTotal = currentSubtotal + serviceFee;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    setStep('checking_out');
    setLoadingMsg('جاري استلام طلبكم وتمريره إلى كابتن الصالة...');

    setTimeout(() => {
      setLoadingMsg('كوب الفخار اليدوي يسخن الآن، باريستا خيال يطحن حبوب البن...');
    }, 1000);

    setTimeout(() => {
      setLoadingMsg('جاري تزيين الفوتوشيني بالبيستاشيو وتوضيب الطلب الدافئ...');
    }, 2200);

    setTimeout(() => {
      const user = getStoredUser();
      const generatedOrder: CafeOrder = {
        id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
        user: user ? { name: user.name, phone: user.phone } : null,
        items: [...cartItems],
        totalPrice: grandTotal.toLocaleString('ar-SY') + ' ل.س',
        tableNumber,
        notes: orderNotes.trim() || undefined,
        status: 'جاري تحضير القهوة الفخارية المختصة...',
        createdAt: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
      };

      // Save to orders list in localStorage
      const existingOrdersRaw = localStorage.getItem('khayal_orders');
      const allOrders: CafeOrder[] = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];
      allOrders.unshift(generatedOrder);
      localStorage.setItem('khayal_orders', JSON.stringify(allOrders));

      // Clear Cart
      localStorage.removeItem('khayal_cart');
      setCartItems([]);

      setCreatedOrder(generatedOrder);
      setStep('success');

      // Dispatch changes
      window.dispatchEvent(new Event('khayal_cart_pulsate'));
      window.dispatchEvent(new Event('khayal_orders_changed'));
    }, 3500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[190] overflow-hidden font-cairo text-right" dir="rtl">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#2D2926]/75 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      <div className="absolute inset-y-0 left-0 max-w-full flex">
        {/* Slid-out Panel */}
        <div className="w-screen max-w-md bg-[#FFF9F2] shadow-2xl flex flex-col h-full border-r border-[#E5D5C6] relative overflow-hidden bg-texture">
          
          {/* Header */}
          <div className="p-6 border-b border-[#E5D5C6] flex justify-between items-center bg-white">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛍️</span>
              <h3 className="text-xl font-bold text-[#2D2926]">سلة طلبات خيال</h3>
            </div>
            <button 
              onClick={onClose} 
              className="w-10 h-10 border border-[#E5D5C6] rounded-full flex items-center justify-center hover:bg-red-50 text-gray-500 font-bold transition-all"
            >
              ✕
            </button>
          </div>

          {/* Core Panel state switch */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* STATE 1: STANDARD CART VIEW */}
            {step === 'cart' && (
              <>
                {cartItems.length === 0 ? (
                  <div className="text-center py-20 text-gray-400 space-y-4">
                    <span className="text-5xl block">☕</span>
                    <p className="text-sm">سلتك خالية من ضيافة خيال الحلبية.</p>
                    <p className="text-xs text-[#8B5E3C]">تصفح المنيو واطلب كوب فخار أو طبق حلى رائع لبدء التجربة!</p>
                    <button 
                      onClick={onClose}
                      className="mt-4 bg-[#C05E41]/10 text-[#C05E41] hover:bg-[#C05E41]/20 font-bold px-6 py-2 rounded-xl text-xs transition-colors"
                    >
                      متابعة تصفح المنيو
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Cart Items List */}
                    <div className="space-y-4">
                      <span className="text-xs font-bold text-[#8B5E3C] uppercase tracking-widest block">الأصناف المختارة</span>
                      {cartItems.map((item) => (
                        <div key={item.id} className="bg-white p-4 rounded-3xl border border-[#E5D5C6] flex gap-4 items-center">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-16 h-16 rounded-xl object-cover" 
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-[#2D2926] truncate">{item.name}</h4>
                            <p className="text-xs text-[#C05E41] font-bold mt-1">{item.price}</p>
                          </div>
                          
                          {/* Qty selectors */}
                          <div className="flex items-center gap-2 border border-[#E5D5C6] rounded-xl px-2 py-1 bg-[#FFF9F2]">
                            <button 
                              onClick={() => handleUpdateQty(item.id, 1)}
                              className="w-5 h-5 font-bold hover:text-[#C05E41] transition-colors"
                            >
                              +
                            </button>
                            <span className="text-xs font-bold w-4 text-center mt-0.5">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateQty(item.id, -1)}
                              className="w-5 h-5 font-bold hover:text-red-500 transition-colors"
                            >
                              -
                            </button>
                          </div>

                          {/* Delete button */}
                          <button 
                            onClick={() => handleRemove(item.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors text-sm pr-1"
                          >
                            🗑️
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Dining Details options */}
                    <div className="bg-white p-5 rounded-3xl border border-[#E5D5C6] space-y-4">
                      <span className="text-xs font-bold text-[#8B5E3C] block pb-2 border-b border-gray-100">تفاصيل الخدمة وصالة الجلوس</span>
                      
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">حدد مكان جلوسك أو طاولتك الكريمة:</label>
                        <select 
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          className="w-full bg-[#FFF9F2] border border-[#E5D5C6] rounded-xl px-3 py-2.5 text-xs text-[#2D2926] focus:outline-none"
                        >
                          <option value="طاولة 1 (بجانب البار الفخاري)">طاولة 1 (بجانب البار الفخاري)</option>
                          <option value="طاولة 4 (بجانب النافذة المطلة)">طاولة 4 (بجانب النافذة المطلة)</option>
                          <option value="طاولة 12 (منطقة المظلات والقش)">طاولة 12 (منطقة المظلات والقش)</option>
                          <option value="الجلسة الكبرى (الكنب التراثي الكتن)">الجلسة الكبرى (الكنب التراثي الكتان)</option>
                          <option value="سفري / استلام خارجي جاهز">سفري / استلام خارجي جاهز</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-400 mb-1">وصايا خاصة للطلب (اختياري):</label>
                        <input 
                          type="text"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder="مثلاً: قليل شوكولاته، مع حليب شوفان، إلخ..."
                          className="w-full bg-[#FFF9F2] border border-[#E5D5C6] rounded-xl px-3 py-2.5 text-xs text-[#2D2926] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* STATE 2: CHECKING OUT SPINNER */}
            {step === 'checking_out' && (
              <div className="py-24 text-center space-y-6">
                <div className="w-16 h-16 border-4 border-[#C05E41] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <h4 className="text-lg font-bold text-[#2D2926] animate-pulse">جاري إشعال مواقد خيال...</h4>
                <p className="text-xs text-[#8B5E3C] max-w-sm mx-auto leading-relaxed">
                  {loadingMsg}
                </p>
                <div className="text-[10px] text-gray-400">
                  * عملية تحضير تفاعلية، يتم جدولتها وحفظها محلياً
                </div>
              </div>
            )}

            {/* STATE 3: CHECKOUT SUCCESS RECEIPT */}
            {step === 'success' && createdOrder && (
              <div className="space-y-6 py-4 animate-fade-in text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full text-green-500 border border-green-100 flex items-center justify-center text-3xl mx-auto shadow-sm">
                  ⚡
                </div>
                <div>
                  <h4 className="text-2xl font-amiri font-bold text-[#2D2926]">طلبك في طريقه إليك!</h4>
                  <p className="text-xs text-[#8B5E3C] mt-1">تمت محاكاة التحضير وحفظ الطلب في حسابك</p>
                </div>

                {/* Elegant Receipt graphic block */}
                <div className="bg-white rounded-[2rem] border border-[#E5D5C6] p-6 shadow-sm max-w-xs mx-auto text-right space-y-4">
                  <div className="text-center font-mono border-b border-dashed border-gray-200 pb-3">
                    <span className="text-[10px] text-gray-400 block font-sans">معرف الطلب المحلي</span>
                    <span className="font-bold text-lg text-[#C05E41]">{createdOrder.id}</span>
                    <span className="block text-[9px] text-gray-400 mt-1">كافيه خيال - حي الفرقان، حلب</span>
                  </div>

                  <div className="text-xs space-y-2 text-gray-600 border-b border-gray-100 pb-3">
                    <p className="flex justify-between">
                      <span>الخدمة في:</span>
                      <span className="font-bold text-gray-900">{createdOrder.tableNumber}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>الوقت:</span>
                      <span className="font-semibold">{createdOrder.createdAt}</span>
                    </p>
                  </div>

                  {/* Receipt Items list */}
                  <div className="space-y-2 border-b border-gray-100 pb-3">
                    {createdOrder.items.map(item => (
                      <div key={item.id} className="flex justify-between text-xs text-gray-700">
                        <span>{item.name} ×{item.quantity}</span>
                        <span className="font-mono">{(item.priceNumeric * item.quantity).toLocaleString('ar-SY')} ل.س</span>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-1.5 pt-1 text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>رسوم الخدمة والضيافة:</span>
                      <span>5,000 ل.س</span>
                    </div>
                    <div className="flex justify-between font-bold text-sm text-[#2D2926] pt-1">
                      <span>المجموع الكلي:</span>
                      <span>{createdOrder.totalPrice}</span>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-relaxed">
                  يمكنك تتبع تقدم طلبك وكامل التفاصيل في أي وقت داخل علامة تبويب <span className="font-bold text-[#C05E41]">"طلباتي"</span> بملفك الشخصي.
                </p>

                <div className="pt-2">
                  <button 
                    onClick={onClose}
                    className="bg-[#2D2926] text-white px-8 py-3 rounded-full hover:bg-[#C05E41] transition-all font-bold text-xs"
                  >
                    استمر بالتصفح 🌸
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Checkout footer panel */}
          {step === 'cart' && cartItems.length > 0 && (
            <div className="p-6 border-t border-[#E5D5C6] bg-white space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>رسوم الخدمة والتوصيل للصالة:</span>
                  <span className="font-mono">5,000 ل.س</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-[#2D2926]">
                  <span>المجموع الكلي المقدر:</span>
                  <span className="text-xl text-[#C05E41] font-mono">{grandTotal.toLocaleString('ar-SY')} ل.س</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <button 
                  onClick={handleCheckout}
                  className="bg-[#C05E41] text-white py-4 rounded-2xl hover:bg-[#8B5E3C] transition-all font-bold text-sm text-center shadow-lg hover:shadow-xl"
                >
                  تأكيد وإرسال الطلب للصالة ☕ ✨
                </button>
                <p className="text-[10px] text-gray-400 text-center">
                  * هذا طلب عرض توضيحي يحاكي آلية الكافيه بدون معاملات مالية حقيقية.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
