import { MenuItem } from './types';

// Preset mock accounts for simulated logins
export interface MockUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  points: number;
  tier: 'برونزي' | 'فضي' | 'ذهبي';
}

export const PRESET_USERS: MockUser[] = [
  {
    id: 'user-1',
    name: 'أبو أحمد الحلبي',
    email: 'abo.ahmad@khayal.com',
    phone: '0933123456',
    points: 1250,
    tier: 'ذهبي'
  },
  {
    id: 'user-2',
    name: 'ديالا الفرقان',
    email: 'diyala@khayal.com',
    phone: '0944987654',
    points: 450,
    tier: 'فضي'
  }
];

// Helper methods for localStorage
export const getStoredUser = (): MockUser | null => {
  const user = localStorage.getItem('khayal_user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user: MockUser | null) => {
  if (user) {
    localStorage.setItem('khayal_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('khayal_user');
  }
};

// Interface for bookings
export interface TableBooking {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guestsCount: number;
  zone: 'النوافذ المطلة على الفرقان' | 'الجلسة التراثية الهادئة' | 'جوار ركن البار والتصميم الفخاري' | 'ركن القش المعلق الفاخر';
  specialNotes?: string;
  status: 'تم التأكيد' | 'قيد الانتظار' | 'مكتمل';
  createdAt: string;
}

// Interface for orders
export interface OrderItem {
  id: string;
  name: string;
  price: string;
  priceNumeric: number;
  quantity: number;
  image: string;
}

export interface CafeOrder {
  id: string;
  user: { name: string; phone: string } | null;
  items: OrderItem[];
  totalPrice: string;
  tableNumber: string;
  notes?: string;
  status: 'جاري استلام الطلب' | 'جاري تحضير القهوة الفخارية المختصة...' | 'جاري تزيين وتحضير الحلى الحصري...' | 'طلبك جاهز للاستلام! ✨';
  createdAt: string;
}

// Simulated AI chatbot response generator
export const generateSimulatedBotResponse = async (userMessage: string): Promise<string> => {
  const normalizedMessage = userMessage.trim().toLowerCase();
  
  // Custom artificial delay to give the feeling of "real calculation / thinking"
  await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

  // Keyword Matching
  if (normalizedMessage.includes('حجز') || normalizedMessage.includes('طاولة') || normalizedMessage.includes('طاولت') || normalizedMessage.includes('احجز')) {
    return `أهلاً بك! حجز الطاولات في فرعنا بـ حي الفرقان سهل للغاية. 
    يمكنك الضغط على زر "احجز طاولتك" في أعلى الصفحة لاختيار التاريخ، الوقت، عدد الضيوف، والمنطقة المفضلة لديك (مثل الجلسة التراثية أو المطلة على شارع الأقواس). 
    بعد التأكيد، سيتم تسجيل حجزك فوراً وحفظه في حسابك لإظهاره عند وصولك الميمون لعندنا! ✨`;
  }

  if (normalizedMessage.includes('قهوة') || normalizedMessage.includes('بن') || normalizedMessage.includes('حب') || normalizedMessage.includes('سبريسو') || normalizedMessage.includes('v60') || normalizedMessage.includes('لاتيه') || normalizedMessage.includes('كابتشينو') || normalizedMessage.includes('فلو') || normalizedMessage.includes('فنجان')) {
    return `يا ميت مرحب! القهوة في كافيه "خيال" ليست مجرد مشروب، بل هي طقس يومي من السكينة والأصالة السورية. 
    نحن نستورد حبوب البن المختصة العالية الجودة ونحضرها بأقوى معايير التخمير. 
    ما يميزنا بفرع الفرقان هو تقديم القهوة في أكواب فخارية مصنوعة على أيدي أمهر الحرفيين لتستمتع بالدفء والروح التراثية في كل رشفة. 
    ننصحك بشدة بتجربة "لاتيه خيال" المميز أو "كابتشينو خيال الفخاري" اللذيذ!`;
  }

  if (normalizedMessage.includes('كريب') || normalizedMessage.includes('حلو') || normalizedMessage.includes('كيك') || normalizedMessage.includes('بوكس') || normalizedMessage.includes('شوكولاته') || normalizedMessage.includes('بانكيك') || normalizedMessage.includes('وافل')) {
    return `الحلويات في خيال مغزولة بالحب والشوكولاتة البلجيكية الغنية! 
    - هل جربت "بوكس خيال" الاستثنائي؟ إنه الخيار الأول في حلب للمشاركة ويحتوي على مزيج رائع من الكريب، الوافل، والبانكيك مع فواكه فريش و4 صوصات فاخرة.
    - كما ننصحك بـ "فوتوشيني كريب" المغطى بالبيستاشيو الرائع وصوص الشوكولاتة المزدوج. 
    الحلى عندنا هو التوازن الأمثل لمرارة قهوتك المختصة الدافئة!`;
  }

  if (normalizedMessage.includes('موقع') || normalizedMessage.includes('عنوان') || normalizedMessage.includes('مكان') || normalizedMessage.includes('وين') || normalizedMessage.includes('أين') || normalizedMessage.includes('الفرقان') || normalizedMessage.includes('شارع') || normalizedMessage.includes('حلب')) {
    return `تجدنا بكل فخر في عاصمة الأصالة "حلب" الشهباء، وتحديداً في حي الفرقان الراقي - شارع الأقواس المتميز. 
    صممنا فرعنا ليكون ملاذاً هادئاً يجمع بين الفخار الدافئ وتفاصيل ثريات القش والخوص الطبيعية التي تتدلى كخيوط شمس من غسق حلب. 
    نفتح أبوابنا يومياً بانتظاركم لنصنع معاً لحظات لا تُنسى.`;
  }

  if (normalizedMessage.includes('سعر') || normalizedMessage.includes('أسعار') || normalizedMessage.includes('بكم') || normalizedMessage.includes('غالي') || normalizedMessage.includes('رخيص')) {
    return `أهلاً بك! حرصنا في "خيال" على توفير منيو غني ومتنوع يناسب كل الأذواق بأسعار مدروسة تعكس جودتنا الفائقة ومكوناتنا الطازجة:
    - المشروبات الباردة والمنعشة تبدأ من 35,000 ل.س.
    - قهوتنا المختصة الفخارية المميزة تتراوح بين 38,000 و 40,000 ل.س.
    - بوكس خيال التشاركي الضخم متوفر بقيمة 185,000 ل.س.
    يمكنك تصفح القائمة الكاملة ورؤية أسعار كل صنف بدقة في قسم "القائمة" بصفحتنا الرئيسية، كما يمكنك الطلب الآن كطلب تجريبي سريع!`;
  }

  if (normalizedMessage.includes('سلام') || normalizedMessage.includes('مرحبا') || normalizedMessage.includes('هلا') || normalizedMessage.includes('مرحب') || normalizedMessage.includes('صباح') || normalizedMessage.includes('مساء') || normalizedMessage.includes('أهل')) {
    return `يا ميت أهلاً وسهلاً بك في خيال حلب! 🌸 
    أسعد الله جميع أوقاتك بكل خير وسكينة. يسعدنا دعمك وتواصلك العرمرم معنا اليوم. 
    كيف يمكن لمستشار القهوة والحلى الخاص بنا في خيال أن يساعدك اليوم؟ هل تبحث عن ترشيح لقهوتك، حجز طاولة، أم تود الاستفسار عن تفاصيل تصميمنا الفخاري؟`;
  }

  if (normalizedMessage.includes('ديكور') || normalizedMessage.includes('قش') || normalizedMessage.includes('فخار') || normalizedMessage.includes('تراث') || normalizedMessage.includes('خوص') || normalizedMessage.includes('تصميم')) {
    return `أهلاً بك! في كافيه "خيال"، أردنا إعادة إحياء التراث السوري العريق بلمسة عصرية تُريح النظر وتُلهم الروح. 
    صممنا الفضاء ليتزين بالخامات الطبيعية بالكامل؛ من ثريات القش والأسقف المصنوعة من أغصان الخوص الطبيعية، وصولاً إلى الحوائط التي تحمل نسيج الفخار الطيني الدافئ. 
    حتى أكواب قهوتك، تم صبها وفخرها محلياً بأيدي أمهر الخزافين لتتناغم مع روح حي الفرقان الدافئة. تفضل بزيارتنا لتستشعر هذا الدفء بنفسك!`;
  }

  // Fallback responses compiled beautifully
  const randomFallbacks = [
    `يا ميت أهلاً بك! في كافيه "خيال" بحي الفرقان، نسعى دوماً لتقديم تجربة تلمس حواسك. هل تود أن نرشح لك قهوة اليوم العذبة أم كيكة التمر التراثية؟`,
    `يسعدنا تواصلك جداً! نحن حالياً بانتظارك في حي الفرقان لتقديم تجربة بصرية وذوقية فريدة عبر تراث القش والفخار والقهوة العبقة. اسألني عن المنيو أو الحجوزات بأي وقت!`,
    `بكل سرور نجيبك! ميزتنا هي التفاصيل الراقية والأصالة الحلبية الكريمة. هل تبحث عن تفاصيل الأسعار، أم تود حجز طاولة خاصة لتجمع بين دفء الأصدقاء ونكهة كابتشينو الفخار؟`,
    `أهلاً بك في فكر ووجدان "خيال". نحن بوابتك للحظات السكينة والهدوء. كيف يمكنني أن أدلك على بهجة فنجان قهوة أو كريب فوتوشيني اللذيذ حالياً؟`
  ];

  return randomFallbacks[Math.floor(Math.random() * randomFallbacks.length)];
};
