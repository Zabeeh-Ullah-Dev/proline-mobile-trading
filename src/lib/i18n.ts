import type { AppLocale, BookingStatus } from './repairLogic';

export interface Translations {
  nav: {
    estimate: string;
    services: string;
    studio: string;
    track: string;
    visit: string;
    bookRepair: string;
    staff: string;
    langToggle: string;
  };
  hero: {
    locationLine: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    subcopy: string;
    ctaPrimary: string;
    ctaSecondary: string;
    googleRating: string;
    configureLayer: string;
    expressLabel: string;
    stats: Array<{ value: string; label: string }>;
  };
  diagnostic: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subcopy: string;
    stepBrand: string;
    stepModel: string;
    modelCustomPlaceholder: string;
    stepService: string;
    stepSpeed: string;
    standard: string;
    express: string;
    guideRange: string;
    inspectionNote: string;
    benchTime: string;
    coverage: string;
    bookBtn: string;
    whatsappBtn: string;
  };
  services: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subcopy: string;
    fromPrefix: string;
    warrantyUnit: string;
  };
  process: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subcopy: string;
    steps: Array<{ index: string; title: string; body: string }>;
    caption1Title: string;
    caption1Meta: string;
    caption2Title: string;
    caption2Meta: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    phoneLabel: string;
    brandLabel: string;
    modelLabel: string;
    serviceLabel: string;
    speedLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    savedLabel: string;
    copyCode: string;
    copied: string;
    printCard: string;
    warrantyUntil: string;
    trackLiveBtn: string;
    whatsappConfirm: string;
    anotherBooking: string;
    qrCaption: string;
    trackerTitle: string;
    trackerSub: string;
    lookupBtn: string;
    sampleLabel: string;
    emptyTracker: string;
    currentStage: string;
    techNoteLabel: string;
    customerLabel: string;
    estimateLabel: string;
    turnaroundLabel: string;
    stageLabels: Record<BookingStatus, { label: string; detail: string }>;
  };
  reviews: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    addBtn: string;
    closeBtn: string;
    nameLabel: string;
    deviceLabel: string;
    serviceLabel: string;
    ratingLabel: string;
    commentLabel: string;
    postBtn: string;
    visitTitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    whatsappBtn: string;
    directionsBtn: string;
    faqTitle: string;
    faqs: Array<{ q: string; a: string }>;
  };
  staff: {
    title: string;
    subtitle: string;
    setupTitle: string;
    setupDesc: string;
    passwordLabel: string;
    confirmLabel: string;
    createBtn: string;
    signInBtn: string;
    signOutBtn: string;
    refreshBtn: string;
    allFilter: string;
    emptyQueue: string;
    techNotePlaceholder: string;
    saveUpdate: string;
    savedToast: string;
    totalTickets: string;
    inProgress: string;
    readyPickup: string;
    searchPlaceholder: string;
  };
  footer: {
    tagline: string;
    staffPortal: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<AppLocale, Translations> = {
  en: {
    nav: {
      estimate: 'Estimate',
      services: 'Services',
      studio: 'Studio',
      track: 'Track',
      visit: 'Visit',
      bookRepair: 'Book Repair',
      staff: 'Staff',
      langToggle: 'عربي',
    },
    hero: {
      locationLine: "Al Satwa, Dubai · 25 Al Hudaiba Rd",
      headlineStart: 'Precision phone repair,',
      headlineAccent: 'restored',
      headlineEnd: 'to factory standard.',
      subcopy:
        'Select any component on the device to preview AED pricing, bench turnaround, and warranty coverage — or book your repair slot directly with our Al Satwa studio.',
      ctaPrimary: 'Get Repair Estimate',
      ctaSecondary: 'Track Ticket',
      googleRating: 'from 459 Google reviews',
      configureLayer: 'Configure',
      expressLabel: 'express',
      stats: [
        { value: '4.9 / 5', label: 'Google Maps rating' },
        { value: '459', label: 'Verified customer reviews' },
        { value: '25–60 min', label: 'Express common repairs' },
        { value: 'Up to 6 mo', label: 'Written parts warranty' },
      ],
    },
    diagnostic: {
      eyebrow: 'Repair Estimator',
      title: 'Clear pricing before',
      titleAccent: 'you step in.',
      subcopy:
        'Choose your brand, exact model tier, and repair service to preview your AED guide range and warranty.',
      stepBrand: '01 · Brand',
      stepModel: '02 · Model tier',
      modelCustomPlaceholder: 'Or type an exact model name',
      stepService: '03 · Repair service',
      stepSpeed: '04 · Turnaround speed',
      standard: 'Standard Bench',
      express: 'Express Priority',
      guideRange: 'Estimated repair range',
      inspectionNote: 'Final quote confirmed after visual bench inspection at Al Satwa.',
      benchTime: 'Typical bench time',
      coverage: 'Parts & labor warranty',
      bookBtn: 'Book This Repair',
      whatsappBtn: 'Ask on WhatsApp',
    },
    services: {
      eyebrow: 'Workshop Disciplines',
      title: 'Six specialties,',
      titleAccent: 'watchmaker precision.',
      subcopy:
        'Every service uses tested components, clean sealing gaskets, and documented warranty coverage. Select any card to calculate your price.',
      fromPrefix: 'From',
      warrantyUnit: 'mo warranty',
    },
    process: {
      eyebrow: 'The Al Satwa Atelier',
      title: 'Honest craft from',
      titleAccent: 'check-in to handover.',
      subcopy:
        'No guesswork, no surprise fees. Every device receives a live tracking ticket and a written QR warranty card.',
      steps: [
        {
          index: '01',
          title: 'Inspect & quote first',
          body: 'Bring your phone to Al Satwa or reserve online. We verify the fault under magnification and confirm the final AED price before starting.',
        },
        {
          index: '02',
          title: 'Precision bench rebuild',
          body: 'Calibrated OLED panels, zero-cycle battery cells, and ESD-safe micro-soldering ensure every part seats cleanly with fresh seals.',
        },
        {
          index: '03',
          title: 'Tested handover & QR warranty',
          body: 'Every device clears touch, autofocus, audio, and charging checks before receiving its printable QR warranty card.',
        },
      ],
      caption1Title: 'Proline Studio · 25 Al Hudaiba Rd',
      caption1Meta: 'Same-day diagnostics',
      caption2Title: 'Micro-assembly & calibration bench',
      caption2Meta: 'ESD-safe optics lab',
    },
    booking: {
      eyebrow: 'Reservations & Live Tracker',
      title: 'Book your slot or',
      titleAccent: 'track your ticket.',
      formTitle: 'Reserve a repair ticket',
      formSub: 'Get an instant PL-XXXX code, QR pass, and warranty date.',
      nameLabel: 'Full name',
      phoneLabel: 'Mobile or WhatsApp',
      brandLabel: 'Brand',
      modelLabel: 'Phone model',
      serviceLabel: 'Repair service',
      speedLabel: 'Turnaround',
      notesLabel: 'Damage notes (optional)',
      notesPlaceholder: 'Briefly describe screen cracks, charging issues, or water exposure.',
      submitBtn: 'Generate Booking Ticket',
      submittingBtn: 'Creating ticket...',
      savedLabel: 'Repair ticket issued',
      copyCode: 'Copy code',
      copied: 'Copied',
      printCard: 'Print QR Card',
      warrantyUntil: 'Warranty valid until',
      trackLiveBtn: 'Track live',
      whatsappConfirm: 'Send on WhatsApp',
      anotherBooking: 'Book another device',
      qrCaption: 'Scan at pickup or to check live status',
      trackerTitle: 'Track an active repair',
      trackerSub: 'Enter your ticket code to view live bench status and technician notes.',
      lookupBtn: 'Look up',
      sampleLabel: 'Sample tickets:',
      emptyTracker:
        'Enter a booking code above or select a sample ticket to inspect live progress and warranty details.',
      currentStage: 'Current stage',
      techNoteLabel: 'Technician note',
      customerLabel: 'Device',
      estimateLabel: 'Guide estimate',
      turnaroundLabel: 'Turnaround',
      stageLabels: {
        received: { label: 'Received', detail: 'Checked in at Al Satwa counter' },
        diagnostics: { label: 'Diagnostics', detail: 'Optical and power-rail inspection' },
        repairing: { label: 'Precision Repair', detail: 'Component rebuild under microscope' },
        quality_check: { label: 'Quality Check', detail: 'Seal, touch, and wattage test' },
        ready: { label: 'Ready', detail: 'Calibrated and cleared for pickup' },
      },
    },
    reviews: {
      eyebrow: 'Customer Trust',
      title: '4.9 stars from',
      titleAccent: '459 Dubai reviews.',
      addBtn: 'Leave a review',
      closeBtn: 'Close form',
      nameLabel: 'Your name',
      deviceLabel: 'Device repaired',
      serviceLabel: 'Service',
      ratingLabel: 'Rating',
      commentLabel: 'Short review',
      postBtn: 'Publish review',
      visitTitle: 'Visit our Al Satwa studio',
      addressLabel: 'Address',
      phoneLabel: 'Call or WhatsApp',
      hoursLabel: 'Hours',
      hoursValue: 'Open daily · Walk-ins & booked tickets welcome',
      whatsappBtn: 'Message on WhatsApp',
      directionsBtn: 'Google Maps',
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          q: 'How accurate is the online repair estimate?',
          a: 'Model-tier pricing reflects typical AED ranges for each series. Your technician inspects the device first and confirms the exact price before any repair begins.',
        },
        {
          q: 'How long do common screen and battery repairs take?',
          a: 'Most OLED display swaps, battery renewals, and charging port repairs are completed within 25 to 60 minutes once checked in at our Al Satwa counter.',
        },
        {
          q: 'How does the QR warranty card work?',
          a: 'Every booking ticket includes a scannable QR code linked to your ticket status and written warranty expiry date covering parts and workmanship.',
        },
        {
          q: 'Where is Proline Mobile Trading located?',
          a: "We are located at 25 Al Hudaiba Rd, Al Bada', Dubai, in the heart of Al Satwa. Use the Google Maps button for direct navigation.",
        },
      ],
    },
    staff: {
      title: 'Technician Bench Board',
      subtitle: 'Update live ticket stages and leave bench notes for customers.',
      setupTitle: 'Set up your staff password',
      setupDesc:
        'Create the first-time password to lock this technician board. You can also configure ADMIN_PASSWORD in server settings anytime.',
      passwordLabel: 'Staff password',
      confirmLabel: 'Confirm password',
      createBtn: 'Create Password & Open Board',
      signInBtn: 'Sign In',
      signOutBtn: 'Sign Out',
      refreshBtn: 'Refresh',
      allFilter: 'All',
      emptyQueue: 'No repair tickets match this filter.',
      techNotePlaceholder: 'Add a bench update visible to the customer...',
      saveUpdate: 'Save update',
      savedToast: 'Updated',
      totalTickets: 'Total',
      inProgress: 'Active',
      readyPickup: 'Ready',
      searchPlaceholder: 'Search ticket, name, or device...',
    },
    footer: {
      tagline: "Independent flagship phone repair in Al Satwa, Dubai.",
      staffPortal: 'Staff Board',
      rights: 'Proline Mobile Trading',
    },
  },
  ar: {
    nav: {
      estimate: 'التكلفة',
      services: 'الخدمات',
      studio: 'الورشة',
      track: 'التتبع',
      visit: 'الموقع',
      bookRepair: 'احجز الآن',
      staff: 'الفنيين',
      langToggle: 'EN',
    },
    hero: {
      locationLine: 'السطوة، دبي · ٢٥ شارع الحضيبة',
      headlineStart: 'صيانة هواتف دقيقة،',
      headlineAccent: 'تُعيد جهازك',
      headlineEnd: 'كالجديد تماماً.',
      subcopy:
        'اختر أي قطعة على الهاتف لمعرفة السعر التقريبي بالدرهم الإماراتي ومدة الصيانة والضمان، أو احجز موعدك مباشرة مع فرعنا في السطوة.',
      ctaPrimary: 'احسب تكلفة الصيانة',
      ctaSecondary: 'تتبع تذكرتك',
      googleRating: 'من ٤٥٩ تقييماً على قوقل',
      configureLayer: 'تفاصيل',
      expressLabel: 'سريع',
      stats: [
        { value: '4.9 / 5', label: 'تقييم خرائط قوقل' },
        { value: '459', label: 'تقييم عملاء موثّق' },
        { value: '25–60 د', label: 'للإصلاحات السريعة' },
        { value: 'حتى 6 أشهر', label: 'ضمان مكتوب للقطع' },
      ],
    },
    diagnostic: {
      eyebrow: 'حاسبة الصيانة',
      title: 'أسعار واضحة قبل',
      titleAccent: 'زيارة المتجر.',
      subcopy:
        'اختر العلامة التجارية وطراز الهاتف ونوع الخدمة لمعرفة السعر التقديري ومدة الضمان.',
      stepBrand: '٠١ · العلامة التجارية',
      stepModel: '٠٢ · طراز الهاتف',
      modelCustomPlaceholder: 'أو اكتب اسم الطراز يدوياً',
      stepService: '٠٣ · نوع الصيانة',
      stepSpeed: '٠٤ · سرعة التنفيذ',
      standard: 'الخدمة العادية',
      express: 'أولوية سريعة',
      guideRange: 'النطاق التقديري للتكلفة',
      inspectionNote: 'يُؤكد السعر النهائي بعد الفحص المباشر في فرع السطوة.',
      benchTime: 'الوقت التقريبي',
      coverage: 'ضمان القطع والعمل',
      bookBtn: 'احجز هذه الصيانة',
      whatsappBtn: 'اسأل عبر واتساب',
    },
    services: {
      eyebrow: 'تخصصات الورشة',
      title: 'ست خدمات متخصصة',
      titleAccent: 'بدقة هندسية عالية.',
      subcopy:
        'نستخدم قطعاً مفحوصة ومواد عزل أصلية مع ضمان واضح. اختر أي خدمة لحساب التكلفة.',
      fromPrefix: 'من',
      warrantyUnit: 'أشهر ضمان',
    },
    process: {
      eyebrow: 'ورشة السطوة',
      title: 'شفافية كاملة من',
      titleAccent: 'الاستلام حتى التسليم.',
      subcopy:
        'دون رسوم مخفية. كل جهاز يحصل على رمز تتبع مباشر وبطاقة ضمان رقمية برمز QR.',
      steps: [
        {
          index: '01',
          title: 'فحص وتسعير مسبق',
          body: 'نستلم جهازك ونحدد العطل بدقة تحت المجهر ثم نؤكد السعر النهائي بالدرهم قبل بدء أي عمل.',
        },
        {
          index: '02',
          title: 'إصلاح وتركيب دقيق',
          body: 'شاشات OLED معايرة وبطاريات جديدة ولحام دقيق ضمن بيئة محمية من الكهرباء الساكنة.',
        },
        {
          index: '03',
          title: 'فحص شامل وضمان QR',
          body: 'يجتاز الهاتف اختبارات اللمس والكاميرا والصوت والشحن قبل تسليمه مع بطاقة ضمان قابلة للطباعة.',
        },
      ],
      caption1Title: 'ورشة برولاين · ٢٥ شارع الحضيبة',
      caption1Meta: 'تشخيص في نفس اليوم',
      caption2Title: 'منصة التركيب والمعايرة الدقيقة',
      caption2Meta: 'فحص بصري وميكانيكي',
    },
    booking: {
      eyebrow: 'الحجز والتتبع المباشر',
      title: 'احجز موعدك أو',
      titleAccent: 'تتبع حالة جهازك.',
      formTitle: 'إنشاء تذكرة صيانة',
      formSub: 'احصل فوراً على رمز PL-XXXX وبطاقة QR وتاريخ الضمان.',
      nameLabel: 'الاسم الكامل',
      phoneLabel: 'رقم الجوال أو واتساب',
      brandLabel: 'العلامة التجارية',
      modelLabel: 'طراز الهاتف',
      serviceLabel: 'نوع الخدمة',
      speedLabel: 'السرعة',
      notesLabel: 'وصف المشكلة (اختياري)',
      notesPlaceholder: 'اذكر باختصار الكسر أو مشكلة الشحن أو تعرض الجهاز للسوائل.',
      submitBtn: 'إصدار تذكرة الحجز',
      submittingBtn: 'جاري الإنشاء...',
      savedLabel: 'تم إصدار تذكرة الصيانة',
      copyCode: 'نسخ الرمز',
      copied: 'تم النسخ',
      printCard: 'طباعة بطاقة QR',
      warrantyUntil: 'الضمان سارٍ حتى',
      trackLiveBtn: 'تتبع الآن',
      whatsappConfirm: 'تأكيد عبر واتساب',
      anotherBooking: 'حجز جهاز آخر',
      qrCaption: 'امسح الرمز عند الاستلام أو لمتابعة الحالة',
      trackerTitle: 'تتبع صيانة حالية',
      trackerSub: 'أدخل رمز التذكرة لعرض المرحلة الحالية وملاحظات الفني.',
      lookupBtn: 'بحث',
      sampleLabel: 'تذاكر تجريبية:',
      emptyTracker: 'أدخل رمز التذكرة أعلاه أو اختر تذكرة تجريبية لعرض مراحل الإصلاح والضمان.',
      currentStage: 'المرحلة الحالية',
      techNoteLabel: 'ملاحظة الفني',
      customerLabel: 'الجهاز',
      estimateLabel: 'التقدير المبدئي',
      turnaroundLabel: 'الوقت المتوقع',
      stageLabels: {
        received: { label: 'تم الاستلام', detail: 'تم تسجيل الجهاز في فرع السطوة' },
        diagnostics: { label: 'قيد التشخيص', detail: 'فحص بصري وفحص دائرة الطاقة' },
        repairing: { label: 'قيد الإصلاح', detail: 'تنفيذ الصيانة الدقيقة على المنصة' },
        quality_check: { label: 'فحص الجودة', detail: 'اختبار اللمس والشحن والعزل' },
        ready: { label: 'جاهز للاستلام', detail: 'تمت المعايرة والجهاز جاهز' },
      },
    },
    reviews: {
      eyebrow: 'ثقة العملاء',
      title: 'تقييم 4.9 نجوم من',
      titleAccent: '٤٥٩ مراجعة في دبي.',
      addBtn: 'أضف تقييمك',
      closeBtn: 'إغلاق النموذج',
      nameLabel: 'اسمك',
      deviceLabel: 'طراز الهاتف',
      serviceLabel: 'الخدمة',
      ratingLabel: 'التقييم',
      commentLabel: 'تجربتك باختصار',
      postBtn: 'نشر التقييم',
      visitTitle: 'زوروا فرعنا في السطوة',
      addressLabel: 'العنوان',
      phoneLabel: 'اتصال أو واتساب',
      hoursLabel: 'المواعيد',
      hoursValue: 'مفتوح يومياً · نرحب بالزيارة المباشرة والحجوزات',
      whatsappBtn: 'تواصل عبر واتساب',
      directionsBtn: 'خرائط قوقل',
      faqTitle: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'ما مدى دقة السعر التقديري؟',
          a: 'تعكس الأسعار النطاق الفعلي حسب طراز الجهاز. يقوم الفني بالفحص أولاً وتأكيد السعر النهائي قبل البدء.',
        },
        {
          q: 'كم تستغرق صيانة الشاشة أو البطارية؟',
          a: 'معظم تبديلات الشاشات والبطاريات ومنافذ الشحن تُنجز خلال ٢٥ إلى ٦٠ دقيقة في فرع السطوة.',
        },
        {
          q: 'كيف تعمل بطاقة الضمان برمز QR؟',
          a: 'تتضمن كل تذكرة رمز QR مرتبطاً بحالة جهازك وتاريخ انتهاء الضمان المكتوب للقطع والعمل.',
        },
        {
          q: 'أين يقع برولاين موبايل تريدنج؟',
          a: 'نقع في ٢٥ شارع الحضيبة، البدع، دبي في قلب السطوة. يمكنك استخدام زر خرائط قوقل للوصول مباشرة.',
        },
      ],
    },
    staff: {
      title: 'لوحة الفنيين',
      subtitle: 'تحديث مراحل التذاكر وإضافة ملاحظات مباشرة للعملاء.',
      setupTitle: 'إنشاء كلمة مرور الموظفين',
      setupDesc: 'أنشئ كلمة المرور الأولى لحماية لوحة الفنيين. يمكنك أيضاً ضبط ADMIN_PASSWORD في إعدادات الخادم.',
      passwordLabel: 'كلمة المرور',
      confirmLabel: 'تأكيد كلمة المرور',
      createBtn: 'إنشاء وفتح اللوحة',
      signInBtn: 'تسجيل الدخول',
      signOutBtn: 'خروج',
      refreshBtn: 'تحديث',
      allFilter: 'الكل',
      emptyQueue: 'لا توجد تذاكر مطابقة لهذا البحث.',
      techNotePlaceholder: 'أضف ملاحظة تظهر للعميل عند تتبع التذكرة...',
      saveUpdate: 'حفظ التحديث',
      savedToast: 'تم الحفظ',
      totalTickets: 'الإجمالي',
      inProgress: 'قيد العمل',
      readyPickup: 'جاهز',
      searchPlaceholder: 'ابحث بالرمز أو الاسم أو الجهاز...',
    },
    footer: {
      tagline: 'صيانة متخصصة للهواتف الرائدة في السطوة، دبي.',
      staffPortal: 'لوحة الفنيين',
      rights: 'برولاين موبايل تريدنج',
    },
  },
};
