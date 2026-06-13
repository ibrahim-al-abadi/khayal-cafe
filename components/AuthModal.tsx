import React, { useState, useEffect } from 'react';
import { 
  MockUser, 
  PRESET_USERS, 
  getStoredUser, 
  setStoredUser, 
  TableBooking, 
  CafeOrder 
} from '../mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [currentUser, setCurrentUser] = useState<MockUser | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'bookings' | 'orders'>('profile');
  const [customName, setCustomName] = useState('');
  const [customPhone, setCustomPhone] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [bookings, setBookings] = useState<TableBooking[]>([]);
  const [orders, setOrders] = useState<CafeOrder[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    setCurrentUser(getStoredUser());
    loadLocalData();
  }, [isOpen]);

  const loadLocalData = () => {
    // Load bookings
    const storedBookings = localStorage.getItem('khayal_bookings');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    } else {
      setBookings([]);
    }

    // Load orders
    const storedOrders = localStorage.getItem('khayal_orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      setOrders([]);
    }
  };

  const handlePresetSelect = (user: MockUser) => {
    setStoredUser(user);
    setCurrentUser(user);
    showNotice(`تم تسجيل دخولك بنجاح بصفتك الشخصية الراقية: ${user.name}`);
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customPhone.trim()) {
      showNotice('يرجى ملء الاسم ورقم الهاتف للمتابعة');
      return;
    }

    const newUser: MockUser = {
      id: 'custom-' + Date.now(),
      name: customName,
      email: customEmail || 'guest@khayal.com',
      phone: customPhone,
      points: 150, // Starter benefit points
      tier: 'برونزي'
    };

    setStoredUser(newUser);
    setCurrentUser(newUser);
    showNotice(`أهلاً بك بكوفي خيال، تم تفعيل بطاقة زائر برونزية باسم: ${newUser.name}`);
    
    // Clear form inputs
    setCustomName('');
    setCustomPhone('');
    setCustomEmail('');
    
    // Auto-dispatch window event to notify other components (like navbar) of user change
    window.dispatchEvent(new Event('khayal_auth_changed'));
  };

  const handleLogout = () => {
    setStoredUser(null);
    setCurrentUser(null);
    showNotice('تم تسجيل الخروج بنجاح. طاب يومك!');
    window.dispatchEvent(new Event('khayal_auth_changed'));
  };

  const handleDeleteBooking = (id: string) => {
    const stored = localStorage.getItem('khayal_bookings');
    if (stored) {
      const all: TableBooking[] = JSON.parse(stored);
      const filtered = all.filter(b => b.id !== id);
      localStorage.setItem('khayal_bookings', JSON.stringify(filtered));
      setBookings(filtered);
      showNotice('تم إلغاء الحجز بنجاح وإخلاء الطاولة في صالتنا.');
    }
  };

  const handleDeleteOrder = (id: string) => {
    const stored = localStorage.getItem('khayal_orders');
    if (stored) {
      const all: CafeOrder[] = JSON.parse(stored);
      const filtered = all.filter(o => o.id !== id);
      localStorage.setItem('khayal_orders', JSON.stringify(filtered));
      setOrders(filtered);
      showNotice('تم مسح الطلب التوضيحي من تاريخك.');
    }
  };

  const showNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#2D2926]/75 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="bg-[#FFF9F2] w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden border border-[#E5D5C6] relative z-10 flex flex-col md:flex-row h-[600px] animate-fade-in font-cairo text-right" dir="rtl">
        
        {/* Left Aspect / Aesthetic sidebar */}
        <div className="md:w-5/12 bg-[#2D2926] p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="bg-straw-pattern absolute inset-0 opacity-10"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl">☕</span>
              <h3 className="text-2xl font-amiri font-bold text-[#F5EBE0]">أصالة خيال</h3>
            </div>
            
            <p className="text-gray-300 text-sm leading-relaxed font-light mb-6">
              مرحبًا بك في حساب خيال الذكي. هنا يمكنك تجربة التفاعلات، حجز الطاولات، تتبع طلبات التحضير، وتجميع نقاط الولاء.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-[#D9C5B2]">
                <span className="text-base">✨</span>
                <span>تخزين البيانات آمن ومحلي في متصفحك</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#D9C5B2]">
                <span className="text-base">⭐</span>
                <span>ترقية فورية لفئات برونزية وفضية وذهبية بالنقاط</span>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <div className="border-t border-white/10 pt-4 text-[10px] text-gray-500">
              حي الفرقان، حلب | تجربة رقمية تفاعلية بالكامل
            </div>
          </div>
        </div>

        {/* Right Aspect / Dynamic panels */}
        <div className="md:w-7/12 p-8 flex flex-col h-full overflow-hidden bg-texture">
          {/* Header & Tabs */}
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-xl font-bold text-[#2D2926]">الملف الشخصي التفاعلي</h4>
            <button onClick={onClose} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black">✕</button>
          </div>

          {/* Toast Notification inside modal */}
          {notification && (
            <div className="bg-[#C05E41] text-white px-4 py-2 text-xs rounded-xl mb-4 text-center animate-pulse">
              {notification}
            </div>
          )}

          {/* Tab buttons */}
          <div className="flex border-b border-[#E5D5C6] gap-2 mb-6">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`pb-2 px-3 font-bold text-xs md:text-sm border-b-2 transition-all ${activeTab === 'profile' ? 'border-[#C05E41] text-[#C05E41]' : 'border-transparent text-gray-400 hover:text-[#C05E41]'}`}
            >
              حسابي
            </button>
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`pb-2 px-3 font-bold text-xs md:text-sm border-b-2 transition-all ${activeTab === 'bookings' ? 'border-[#C05E41] text-[#C05E41]' : 'border-transparent text-gray-500 hover:text-[#C05E41]'}`}
            >
              حجوزاتي ({bookings.length})
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`pb-2 px-3 font-bold text-xs md:text-sm border-b-2 transition-all ${activeTab === 'orders' ? 'border-[#C05E41] text-[#C05E41]' : 'border-transparent text-gray-500 hover:text-[#C05E41]'}`}
            >
              طلباتي ({orders.length})
            </button>
          </div>

          {/* Tab contents */}
          <div className="flex-1 overflow-y-auto pr-1">
            
            {/* TAB: PROFILE & MOCK AUTH */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                {currentUser ? (
                  /* Logged-In State */
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-[#E5D5C6] text-center relative overflow-hidden shadow-sm">
                      <div className="absolute top-4 left-4 bg-[#C05E41]/10 text-[#C05E41] font-bold text-xs px-3 py-1 rounded-full">
                        فئة {currentUser.tier} ✨
                      </div>
                      <div className="w-16 h-16 bg-[#C05E41]/10 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 border border-[#C05E41]/30">
                        👤
                      </div>
                      <h5 className="font-bold text-lg text-[#2D2926]">{currentUser.name}</h5>
                      <p className="text-gray-400 text-xs mt-1">{currentUser.email}</p>
                      <p className="text-[#8B5E3C] text-xs font-mono mt-2" dir="ltr">{currentUser.phone}</p>

                      <div className="grid grid-cols-2 gap-4 mt-6 border-t border-gray-100 pt-6">
                        <div>
                          <span className="text-xs text-gray-400 block">نقاط الولاء</span>
                          <span className="text-2xl font-bold text-[#C05E41] font-mono">{currentUser.points}</span>
                        </div>
                        <div>
                          <span className="text-xs text-gray-400 block">حالة الحساب</span>
                          <span className="text-xs font-bold text-green-600 block mt-1.5">نشط (Frontend Mock)</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={handleLogout}
                      className="w-full bg-[#2D2926] text-white py-3 rounded-2xl hover:bg-red-700 hover:text-white transition-colors text-sm font-bold"
                    >
                      تسجيل خروج
                    </button>
                  </div>
                ) : (
                  /* Guest Login choice & Custom signup */
                  <div className="space-y-6">
                    <div>
                      <h5 className="font-bold text-sm text-[#2D2926] mb-3">اختر مستخدم راقٍ للتجربة الفورية:</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PRESET_USERS.map(pUser => (
                          <button
                            key={pUser.id}
                            onClick={() => handlePresetSelect(pUser)}
                            className="bg-white p-4 rounded-2xl border border-[#E5D5C6] hover:border-[#C05E41] hover:shadow-md transition-all text-right flex flex-col justify-between"
                          >
                            <span className="font-bold text-xs text-[#C05E41]">بطاقة {pUser.tier}</span>
                            <span className="font-bold text-[#2D2926] text-sm mt-1">{pUser.name}</span>
                            <span className="text-gray-400 text-[10px] mt-1">{pUser.phone}</span>
                            <span className="text-amber-700 text-xs mt-2 font-bold">{pUser.points} نقطة</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[#E5D5C6] pt-6">
                      <h5 className="font-bold text-sm text-[#2D2926] mb-4">أو قم بإنشاء هوية زائر مخصصة ولحظية:</h5>
                      <form onSubmit={handleCustomLogin} className="space-y-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">الاسم الكامل *</label>
                          <input 
                            type="text" 
                            required
                            value={customName}
                            onChange={(e) => setCustomName(e.target.value)}
                            placeholder="مثال: صالح الشهابي"
                            className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41]"
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">رقم الجوال *</label>
                            <input 
                              type="text" 
                              required
                              value={customPhone}
                              onChange={(e) => setCustomPhone(e.target.value)}
                              placeholder="09XXXXXXXX"
                              className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">البريد الإلكتروني (اختياري)</label>
                            <input 
                              type="email" 
                              value={customEmail}
                              onChange={(e) => setCustomEmail(e.target.value)}
                              placeholder="client@mail.com"
                              className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41]"
                            />
                          </div>
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-[#C05E41] text-white py-3 rounded-2xl hover:bg-[#8B5E3C] transition-all text-xs font-bold shadow-md"
                        >
                          تأكيد دخول الهوية وحفظ محلياً
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: MOCOED BOOKINGS */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {bookings.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-3xl border border-[#E5D5C6] text-gray-400 text-sm">
                    <span className="text-3xl block mb-2">📅</span>
                    لا يوجد طاولات محجوزة حالياً.
                    <br />
                    اضغط على زر <span className="text-[#C05E41] font-bold">"احجز طاولتك"</span> لتسجيل طاولة تجريبية!
                  </div>
                ) : (
                  bookings.map((b) => (
                    <div key={b.id} className="bg-white p-5 rounded-3xl border border-[#E5D5C6] hover:shadow-md transition-all flex justify-between items-start gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">
                            {b.status}
                          </span>
                          <span className="text-xs text-gray-400 font-mono">رمز: #{b.id.substring(b.id.length - 6)}</span>
                        </div>
                        <h6 className="font-bold text-sm text-[#2D2926]">{b.zone}</h6>
                        <div className="text-xs text-gray-600 space-y-0.5">
                          <p>التاريخ: <span className="font-bold text-gray-900">{b.date}</span> | الوقت: <span className="font-bold text-gray-900">{b.time}</span></p>
                          <p>الضيوف: <span className="font-bold text-gray-900">{b.guestsCount} أشخاص</span></p>
                          {b.specialNotes && <p className="text-amber-800 italic mt-1 text-[11px]">ملاحظة: "{b.specialNotes}"</p>}
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDeleteBooking(b.id)}
                        className="text-red-500 hover:text-red-700 text-xs font-bold bg-ref-50 hover:bg-red-100 px-3 py-1.5 rounded-xl transition-colors border border-red-100"
                      >
                        إلغاء
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB: MOCK ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-3xl border border-[#E5D5C6] text-gray-400 text-sm">
                    <span className="text-3xl block mb-2">🛍️</span>
                    ليس لديك أي طلبات قهوة أو حلى نشطة حاليّاً.
                    <br />
                    اطلب بعض المشروبات أو الحلى من قسم القائمة بالأسفل!
                  </div>
                ) : (
                  orders.map((o) => (
                    <div key={o.id} className="bg-white p-5 rounded-3xl border border-[#E5D5C6] hover:shadow-md transition-all flex flex-col gap-3">
                      <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                        <div>
                          <span className="text-xs text-gray-400 font-mono">طلب: #{o.id}</span>
                          <p className="text-xs text-[#C05E41] font-bold mt-1">حالة التحضير: {o.status}</p>
                        </div>
                        <div className="text-left">
                          <span className="font-bold text-sm text-gray-900 block">{o.totalPrice}</span>
                          <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">طاولة {o.tableNumber}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        {o.items.map((it) => (
                          <div key={it.id} className="flex justify-between items-center text-xs text-gray-700">
                            <span>{it.name} (عدد {it.quantity})</span>
                            <span className="text-gray-400">{it.price}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-50">
                        <span className="text-[10px] text-gray-400">{o.createdAt}</span>
                        <button 
                          onClick={() => handleDeleteOrder(o.id)}
                          className="text-gray-400 hover:text-red-500 text-[10px] uppercase font-bold"
                        >
                          مسح السجل
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>

          <div className="mt-4 pt-4 border-t border-[#E5D5C6] text-center">
            <p className="text-[10px] text-[#8B5E3C]">
              * هذه الحسابات والحجوزات مخصصة للعرض و تظل محفوظة بمتصفحك فقط.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AuthModal;
