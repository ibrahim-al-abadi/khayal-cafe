import React, { useState, useEffect } from 'react';
import { TableBooking, getStoredUser } from '../mockData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [zone, setZone] = useState<TableBooking['zone']>('الجلسة التراثية الهادئة');
  const [specialNotes, setSpecialNotes] = useState('');
  
  // Simulation states
  const [step, setStep] = useState<'form' | 'loading' | 'success'>('form');
  const [loadingText, setLoadingText] = useState('');
  const [createdBooking, setCreatedBooking] = useState<TableBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('form');
      const user = getStoredUser();
      if (user) {
        setName(user.name);
        setPhone(user.phone);
      } else {
        setName('');
        setPhone('');
      }
      
      // Set default tomorrow date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().split('T')[0]);
      setTime('19:00');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date || !time) return;

    // Start lovely simulation
    setStep('loading');
    
    // Staggered loading messages to give a "premium cloud validation" feeling
    setLoadingText('جاري الاتصال بنظام صالة خيال بفرع الفرقان...');
    
    setTimeout(() => {
      setLoadingText('جاري التحقق من توفر طاولات في منطقة: ' + zone + '...');
    }, 800);

    setTimeout(() => {
      setLoadingText('جاري توفير تفاصيل الضيافة الحلبية لعدد ' + guestsCount + ' أشخاص...');
    }, 1500);

    setTimeout(() => {
      // Create reservation
      const newBooking: TableBooking = {
        id: 'KH-' + Math.floor(100000 + Math.random() * 900000),
        name,
        phone,
        date,
        time,
        guestsCount,
        zone,
        specialNotes: specialNotes.trim() || undefined,
        status: 'تم التأكيد',
        createdAt: new Date().toLocaleDateString('ar-SY', { hour: '2-digit', minute: '2-digit' })
      };

      // Save to localStorage
      const existing = localStorage.getItem('khayal_bookings');
      const all: TableBooking[] = existing ? JSON.parse(existing) : [];
      all.unshift(newBooking);
      localStorage.setItem('khayal_bookings', JSON.stringify(all));

      setCreatedBooking(newBooking);
      setStep('success');

      // Dispatch auth change event to reload components if necessary
      window.dispatchEvent(new Event('khayal_bookings_changed'));
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#2D2926]/75 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Container */}
      <div className="bg-[#FFF9F2] w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-[#E5D5C6] relative z-10 p-8 md:p-10 animate-fade-in font-cairo text-right" dir="rtl">
        
        {/* Toggle closeness */}
        {step !== 'loading' && (
          <button 
            onClick={onClose} 
            className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white border border-[#E5D5C6] hover:bg-red-50 text-gray-500 font-bold flex items-center justify-center transition-colors shadow-sm"
          >
            ✕
          </button>
        )}

        {/* STEP 1: FORM */}
        {step === 'form' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-block p-3 rounded-full bg-[#C05E41]/10 text-[#C05E41] mb-3">
                <span className="text-3xl">📅</span>
              </div>
              <h3 className="text-3xl font-amiri font-bold text-[#2D2926]">احجز طاولتك العذبة</h3>
              <p className="text-[#8B5E3C] text-sm mt-1">تفضّل باختيار تفاصيل جلستك في حي الفرقان العريق</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#8B5E3C] font-bold mb-1">الاسم الكريم *</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: صالح الشهابي"
                    className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#8B5E3C] font-bold mb-1">رقم الهاتف لتأكيد التواصل *</label>
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09XXXXXXXX"
                    className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926] text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#8B5E3C] font-bold mb-1">تاريخ اليوم المنشود *</label>
                  <input 
                    type="date" 
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#8B5E3C] font-bold mb-1">وقت الزيارة المفضل *</label>
                  <input 
                    type="time" 
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#8B5E3C] font-bold mb-1">عدد الأشخاص الكرام</label>
                  <select 
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'شخص واحد' : n === 2 ? 'شخصين اثنين' : 'أشخاص'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#8B5E3C] font-bold mb-1">المنطقة المفضلة بالصالة</label>
                  <select 
                    value={zone}
                    onChange={(e) => setZone(e.target.value as TableBooking['zone'])}
                    className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926]"
                  >
                    <option value="الجلسة التراثية الهادئة">الجلسة التراثية الهادئة (دفء ريفي)</option>
                    <option value="النوافذ المطلة على الفرقان">النوافذ المطلة على شارع الأقواس</option>
                    <option value="جوار ركن البار والتصميم الفخاري">بجانب بار القهوة الفخارية المختصة</option>
                    <option value="ركن القش المعلق الفاخر">ركن القش المعلق الفاخر</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#8B5E3C] font-bold mb-1">ملاحظات ووصايا خاصة (اختياري)</label>
                <textarea 
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="مثلاً: يفضل طاولة هادئة على الطرف، زاوية عيد ميلاد، إلخ..."
                  rows={2}
                  className="w-full bg-white border border-[#E5D5C6] rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#C05E41] text-[#2D2926]"
                ></textarea>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#C05E41] text-white hover:bg-[#8B5E3C] transition-all font-bold text-sm shadow-xl hover:shadow-2xl hover:scale-[1.01] transform"
                >
                  تأكيد حجز طاولة خيال ☕
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: SIMULATED PROCESSING SPINNER */}
        {step === 'loading' && (
          <div className="py-16 text-center space-y-6">
            <div className="w-16 h-16 border-4 border-[#C05E41] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <h4 className="text-xl font-bold text-[#2D2926] animate-pulse">جاري تنسيق جلستكم الراقية...</h4>
            <p className="text-[#8B5E3C] text-sm max-w-sm mx-auto leading-relaxed">
              {loadingText}
            </p>
            <div className="text-[10px] text-gray-400">
              * نقوم بمحاكاة التحقق من التوافر والربط المحلي فوراً
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS FEEDBACK */}
        {step === 'success' && createdBooking && (
          <div className="text-center space-y-6 py-4 animate-fade-in bg-texture">
            <div className="inline-block p-4 bg-green-50 rounded-full text-green-500 border border-green-100 shadow-sm">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            
            <div className="space-y-1">
              <span className="text-[#C05E41] font-bold text-xs uppercase tracking-widest block">أهلاً بكم في خيال</span>
              <h3 className="text-3xl font-amiri font-bold text-[#2D2926]">تم تأكيد جلستكم بنجاح!</h3>
              <p className="text-[#8B5E3C] text-xs">نحن بانتظاركم في قلب حي الفرقان لصنع ذكرى لا تفنى</p>
            </div>

            {/* Ticket Graphic Layout */}
            <div className="bg-white p-6 rounded-[2rem] border border-[#E5D5C6] shadow-sm max-w-sm mx-auto space-y-3 Divide-y divide-gray-100 relative">
              <div className="absolute left-0 right-0 top-1/2 -mt-4 flex justify-between px-1 pointer-events-none">
                <div className="w-6 h-6 rounded-full bg-[#FFF9F2] -ml-4 border-r border-[#E5D5C6]"></div>
                <div className="w-6 h-6 rounded-full bg-[#FFF9F2] -mr-4 border-l border-[#E5D5C6]"></div>
              </div>

              <div className="pb-3 text-center">
                <span className="text-[10px] text-gray-400 block uppercase font-mono">رقم تأكيد الحجز الفريد</span>
                <span className="text-2xl font-bold text-[#C05E41] tracking-wider font-mono">{createdBooking.id}</span>
              </div>
              
              <div className="pt-3 text-right text-xs space-y-2 text-[#2D2926]">
                <p className="flex justify-between">
                  <span className="text-gray-400">الاسم:</span>
                  <span className="font-bold">{createdBooking.name}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-400">المنطقة:</span>
                  <span className="font-semibold text-xs text-[#2D2926]">{createdBooking.zone}</span>
                </p>
                <div className="grid grid-cols-2 gap-2 border-t border-gray-50 pt-2 text-[11px] text-[#8B5E3C]">
                  <div>
                    <span className="text-gray-400 block">التاريخ والوقت</span>
                    <span className="font-bold text-[#2D2926]">{createdBooking.date} | {createdBooking.time}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">عدد الحضور الكرام</span>
                    <span className="font-bold text-[#2D2926]">{createdBooking.guestsCount} زائرين</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#8B5E3C] text-center max-w-xs mx-auto leading-relaxed">
              * تم حفظ بطاقة الحجز هذه محلياً في ملفك الشخصي بالمنصة. يمكنك تعديلها أو إلغائها متى شئت.
            </p>

            <div className="pt-2">
              <button 
                onClick={onClose}
                className="bg-[#2D2926] text-white px-10 py-3.5 rounded-full font-bold hover:bg-[#C05E41] transition-colors text-xs"
              >
                حسناً، طاب يومكم!
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default BookingModal;
