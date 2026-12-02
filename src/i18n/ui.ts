export type Locale = 'ar' | 'en';

export const LOCALES: readonly Locale[] = ['ar', 'en'] as const;
export const DEFAULT_LOCALE: Locale = 'ar';

export const AGENCY_CONTACT = {
  whatsappDigits: '962700000000',
  phoneDisplay: '+962 70 000 0000',
  email: 'hello@darb-jordan.example'
} as const;

export interface UiDictionary {
  meta: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
    homeTitle: string;
    homeDescription: string;
    destinationsTitle: string;
    destinationsDescription: string;
    packagesTitle: string;
    packagesDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    skipToContent: string;
    primaryLabel: string;
    home: string;
    destinations: string;
    packages: string;
    about: string;
    contact: string;
    switchToEn: string;
    switchToAr: string;
    openMenu: string;
    closeMenu: string;
  };
  demo: {
    badge: string;
    banner: string;
    estimatorNote: string;
    contactNote: string;
    footerNote: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    destinationsTitle: string;
    destinationsLead: string;
    viewAllDestinations: string;
    packagesTitle: string;
    packagesLead: string;
    viewAllPackages: string;
    ethosTitle: string;
    ethosBody: string;
    ethosPoints: readonly { title: string; body: string }[];
    closingTitle: string;
    closingBody: string;
    closingCta: string;
  };
  destinations: {
    pageTitle: string;
    pageLead: string;
    backToAll: string;
    driveFromAmman: string;
    bestSeason: string;
    elevation: string;
    coordinates: string;
    highlightsHeading: string;
    practicalTipHeading: string;
    galleryHeading: string;
    relatedPackagesHeading: string;
    exploreLabel: string;
    seasonGuideTitle: string;
    seasons: readonly { name: string; months: string; note: string }[];
  };
  packages: {
    pageTitle: string;
    pageLead: string;
    backToAll: string;
    filterLabel: string;
    filters: {
      all: string;
      signature: string;
      desert: string;
      heritage: string;
      coastal: string;
    };
    daysUnit: string;
    nightsUnit: string;
    startingFrom: string;
    perPerson: string;
    stopsHeading: string;
    itineraryHeading: string;
    dayLabel: string;
    overnightLabel: string;
    includedHeading: string;
    excludedHeading: string;
    customizeHeading: string;
    viewPackage: string;
    inquireDirect: string;
  };
  estimator: {
    heading: string;
    subheading: string;
    packageLabel: string;
    travelersLabel: string;
    decreaseTravelers: string;
    increaseTravelers: string;
    accommodationLabel: string;
    tiers: {
      heritage: { label: string; detail: string };
      boutique: { label: string; detail: string };
      luxury: { label: string; detail: string };
    };
    guideStyleLabel: string;
    styles: {
      shared: { label: string; detail: string };
      private: { label: string; detail: string };
    };
    addonsLabel: string;
    addons: {
      airportTransfer: { label: string; detail: string };
      petraByNight: { label: string; detail: string };
      wadiRumStargaze: { label: string; detail: string };
      aqabaSnorkel: { label: string; detail: string };
    };
    estimatedTotalLabel: string;
    perTravelerLabel: string;
    durationLabel: string;
    baseStayLabel: string;
    privateGuideLabel: string;
    addonsTotalLabel: string;
    groupDiscountLabel: string;
    includedLabel: string;
    perPersonUnit: string;
    perDayUnit: string;
    perGroupUnit: string;
    baseRateTag: string;
    whatsappCta: string;
    contactCta: string;
    resetCta: string;
    savedNotice: string;
  };
  about: {
    pageTitle: string;
    pageLead: string;
    storyHeading: string;
    storyParagraphs: readonly string[];
    teamHeading: string;
    team: readonly { name: string; role: string; bio: string; region: string }[];
    principlesHeading: string;
    principles: readonly { title: string; body: string }[];
  };
  contact: {
    pageTitle: string;
    pageLead: string;
    builderHeading: string;
    requiredBadge: string;
    optionalBadge: string;
    nameLabel: string;
    namePlaceholder: string;
    nameRequiredError: string;
    dateLabel: string;
    datePlaceholder: string;
    dateFutureHint: string;
    datePastError: string;
    dateClearLabel: string;
    datePrevMonth: string;
    dateNextMonth: string;
    dateYearLabel: string;
    dateMonthLabel: string;
    validationBanner: string;
    packageLabel: string;
    travelersLabel: string;
    tierLabel: string;
    styleLabel: string;
    addonsLabel: string;
    estimateLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    previewHeading: string;
    whatsappBtn: string;
    copyBtn: string;
    copiedStatus: string;
    studioHeading: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    emailLabel: string;
  };
  footer: {
    tagline: string;
    exploreHeading: string;
    regionsHeading: string;
    contactHeading: string;
    copyright: string;
    madeBy: string;
    nativeReviewNote: string;
  };
  breadcrumbs: {
    home: string;
    destinations: string;
    packages: string;
    about: string;
    contact: string;
  };
}

export const UI_DICTIONARY: Record<Locale, UiDictionary> = {
  ar: {
    meta: {
      siteName: 'درب الأردن',
      defaultTitle: 'درب الأردن | رحلات مختارة عبر البتراء ووادي رم والبحر الميت',
      defaultDescription:
        'استكشف الأردن برفقة أدلاء محليين: البتراء، وادي رم، البحر الميت، جرش، والعقبة مع حاسبة أسعار فورية بالدينار الأردني.',
      homeTitle: 'درب الأردن | رحلات صحراوية وتراثية عبر المملكة',
      homeDescription:
        'رحلات خاصة وجماعية مصممة بعناية في الأردن عبر البتراء ووادي رم والبحر الميت وجرش والعقبة.',
      destinationsTitle: 'الوجهات | درب الأردن',
      destinationsDescription:
        'تعرّف على خمس محطات رئيسية في الأردن: البتراء الوردية، صحراء وادي رم، البحر الميت، آثار جرش، وشعاب العقبة.',
      packagesTitle: 'الباقات السياحية وحاسبة التكلفة | درب الأردن',
      packagesDescription:
        'برامج سفر متكاملة في الأردن من يومين إلى سبعة أيام مع تقدير فوري للتكلفة بالدينار الأردني.',
      aboutTitle: 'عن درب الأردن | قصتنا وشركاؤنا المحليون',
      aboutDescription:
        'تعرف على مكتب درب الأردن في جبل عمّان وشراكتنا مع الأدلاء المرخصين والمخيمات البدوية في الجنوب.',
      contactTitle: 'تواصل معنا عبر واتساب | درب الأردن',
      contactDescription:
        'جهّز استفسار رحلتك إلى الأردن وأرسله مباشرة عبر واتساب مع تفاصيل الباقة والسعر التقديري.'
    },
    nav: {
      skipToContent: 'انتقل إلى المحتوى الرئيسي',
      primaryLabel: 'التنقل الرئيسي',
      home: 'الرئيسية',
      destinations: 'الوجهات',
      packages: 'الباقات',
      about: 'من نحن',
      contact: 'تواصل معنا',
      switchToEn: 'English',
      switchToAr: 'العربية',
      openMenu: 'افتح القائمة',
      closeMenu: 'أغلق القائمة'
    },
    demo: {
      badge: 'عرض تجريبي',
      banner:
        'وضع العرض التجريبي: وكالة سياحة افتراضية. الأسعار بالدينار الأردني ورقم الهاتف للاستعراض فقط.',
      estimatorNote:
        'الأسعار المعروضة تقديرية ضمن وضع العرض التجريبي (لا يتم تحصيل أي مبالغ إلكترونية).',
      contactNote:
        'تنبيه العرض التجريبي: هذا النموذج يولّد رسالة واتساب مسبقة التعبئة لرقم عرض افتراضي غير حقيقي.',
      footerNote:
        'مشروع عرض تعريفي لوكالة سفر افتراضية في الأردن. جميع الأسعار وأرقام التواصل لغرض التجربة فقط.'
    },
    home: {
      heroTitle: 'من شقّ البتراء الوردي إلى صمت وادي رم',
      heroSubtitle:
        'مسارات أردنية مصممة على مهل، بصحبة أدلاء محليين ومضيفين بدو من عمّان شمالاً حتى خليج العقبة.',
      heroPrimaryCta: 'استكشف الباقات',
      heroSecondaryCta: 'احسب تكلفة رحلتك',
      destinationsTitle: 'خمس محطات تصنع ملامح الرحلة',
      destinationsLead:
        'من الأعمدة الرومانية في جرش إلى أخفض نقطة على وجه الأرض وقمم الرمل الأحمر جنوباً.',
      viewAllDestinations: 'كل الوجهات الأردنية',
      packagesTitle: 'مسارات مختارة حسب الإيقاع والمدة',
      packagesLead:
        'برامج واضحة التفاصيل بتكلفة ابتدائية شفافة بالدينار الأردني وقابلية كاملة للتخصيص.',
      viewAllPackages: 'استعرض كل الباقات',
      ethosTitle: 'سفر يراعي المكان وأهله',
      ethosBody:
        'نعمل انطلاقاً من جبل عمّان مع أدلاء مرخصين من وزارة السياحة وعائلات تدير مخيمات وبيوت ضيافة محلية، لنبتعد عن الجولات المزدحمة ونمنح كل موقع وقته الحقيقي.',
      ethosPoints: [
        {
          title: 'تسعير واضح بالدينار الأردني',
          body: 'تقدير فوري لتكلفة السكن والمواصلات والإضافات قبل بدء أي محادثة.'
        },
        {
          title: 'مسارات مرنة دون حشو',
          body: 'ساعات هادئة عند شروق السيق وغروب وادي رم بعيداً عن أوقات الذروة.'
        },
        {
          title: 'تنسيق مباشر عبر واتساب',
          body: 'خياراتك من الحاسبة تنتقل تلقائياً إلى رسالة منظمة لفريق الاستقبال.'
        }
      ],
      closingTitle: 'هل رسمت ملامح رحلتك القادمة؟',
      closingBody:
        'اختر أحد المسارات أو أرسل تفاصيل مجموعتك عبر واتساب لنرتب المبيت والمواصلات في غضون ساعات.',
      closingCta: 'ابدأ رسالة واتساب'
    },
    destinations: {
      pageTitle: 'وجهات الأردن الرئيسية',
      pageLead:
        'خمس بيئات متباينة تفصل بينها ساعات قيادة قصيرة: آثار نبطية ورومانية، صحراء رملية، بحر مالح، وشعاب مرجانية.',
      backToAll: 'العودة إلى كل الوجهات',
      driveFromAmman: 'المسافة من عمّان',
      bestSeason: 'أفضل موسم للزيارة',
      elevation: 'الارتفاع / الانخفاض',
      coordinates: 'الإحداثيات',
      highlightsHeading: 'أبرز المحطات والتجارب',
      practicalTipHeading: 'نصيحة من الميدان',
      galleryHeading: 'مشاهد من الموقع',
      relatedPackagesHeading: 'باقات تمرّ بهذه الوجهة',
      exploreLabel: 'تفاصيل الوجهة',
      seasonGuideTitle: 'متى تزور الأردن؟',
      seasons: [
        {
          name: 'الربيع',
          months: 'آذار – أيار',
          note: 'اعتدال نهاري في عمّان وجرش والبتراء مع ازدهار الوديان الشمالية.'
        },
        {
          name: 'الخريف',
          months: 'أيلول – تشرين الثاني',
          note: 'ضوء ذهبي دافئ في وادي رم وأجواء مثالية للمشي الطويل في السيق.'
        },
        {
          name: 'الشتاء',
          months: 'كانون الأول – شباط',
          note: 'دفء لافت في العقبة والبحر الميت مع ليالٍ صافية في الصحراء.'
        }
      ]
    },
    packages: {
      pageTitle: 'الباقات السياحية في الأردن',
      pageLead:
        'اختر مساراً جاهزاً أو عدّل عدد المسافرين ومستوى الإقامة في الحاسبة أسفل الصفحة للحصول على تقدير فوري بالدينار.',
      backToAll: 'العودة إلى كل الباقات',
      filterLabel: 'تصفية الباقات حسب الطابع',
      filters: {
        all: 'كل الباقات',
        signature: 'مسارات شاملة',
        desert: 'الصحراء والجنوب',
        heritage: 'التراث والبحر الميت',
        coastal: 'البحر الأحمر والبتراء'
      },
      daysUnit: 'أيام',
      nightsUnit: 'ليالٍ',
      startingFrom: 'تبدأ من',
      perPerson: 'للشخص الواحد',
      stopsHeading: 'محطات المسار',
      itineraryHeading: 'برنامج الرحلة يوماً بيوم',
      dayLabel: 'اليوم',
      overnightLabel: 'المبيت',
      includedHeading: 'تشمل الباقة',
      excludedHeading: 'لا تشمل الباقة',
      customizeHeading: 'احسب تكلفة هذه الباقة وخصصها',
      viewPackage: 'تفاصيل المسار',
      inquireDirect: 'استفسر عن هذه الباقة عبر واتساب'
    },
    estimator: {
      heading: 'حاسبة تكلفة الرحلة',
      subheading:
        'اختر الباقة وعدد المسافرين ومستوى الضيافة لتظهر التكلفة التقديرية مباشرة بالدينار الأردني.',
      packageLabel: 'اختر الباقة السياحية',
      travelersLabel: 'عدد المسافرين',
      decreaseTravelers: 'تقليل عدد المسافرين',
      increaseTravelers: 'زيادة عدد المسافرين',
      accommodationLabel: 'مستوى الإقامة',
      tiers: {
        heritage: { label: 'مخيم وضيافة تراثية', detail: 'خيام بدوية أصيلة وفنادق ٣ نجوم مختارة' },
        boutique: {
          label: 'فنادق بوتيك (٤ نجوم)',
          detail: 'إقامة هادئة قريبة من البتراء وخليج العقبة'
        },
        luxury: {
          label: 'نُزل صحراوية فاخرة',
          detail: 'قباب زجاجية في وادي رم ومنتجعات البحر الميت'
        }
      },
      guideStyleLabel: 'أسلوب الجولة والتنقل',
      styles: {
        shared: { label: 'مجموعة صغيرة مشتركة', detail: 'حتى ١٠ مسافرين مع مرشد مرخص' },
        private: { label: 'سيارة خاصة ودليل متفرغ', detail: 'توقيت مرن وتوقفات إضافية حسب رغبتك' }
      },
      addonsLabel: 'إضافات اختيارية',
      addons: {
        airportTransfer: {
          label: 'استقبال وتوديع مطار الملكة علياء',
          detail: 'سائق خاص ذهاباً وإياباً'
        },
        petraByNight: { label: 'جولة البتراء ليلاً بالشموع', detail: 'تذكرة المساء مع مرافق محلي' },
        wadiRumStargaze: {
          label: 'سهرة رصد النجوم ودفع رباعي إضافي',
          detail: 'في محمية وادي رم ليلاً'
        },
        aqabaSnorkel: { label: 'رحلة قارب وغطس في خليج العقبة', detail: 'معدات كاملة وغداء بحري' }
      },
      estimatedTotalLabel: 'التكلفة التقديرية الإجمالية',
      perTravelerLabel: 'المعدل التقديري للفرد',
      durationLabel: 'المدة',
      baseStayLabel: 'الإقامة والمسار الأساسي',
      privateGuideLabel: 'إضافة السيارة الخاصة والدليل',
      addonsTotalLabel: 'الإضافات المختارة',
      groupDiscountLabel: 'خصم المجموعة المطبق',
      includedLabel: 'مشمول',
      perPersonUnit: 'للشخص',
      perDayUnit: 'لليوم',
      perGroupUnit: 'للمجموعة',
      baseRateTag: 'السعر الأساسي (×١)',
      whatsappCta: 'أرسل التقدير عبر واتساب',
      contactCta: 'متابعة وتعديل الرسالة',
      resetCta: 'إعادة ضبط الخيارات',
      savedNotice: 'تم حفظ اختياراتك محلياً في المتصفح لسهولة المقارنة.'
    },
    about: {
      pageTitle: 'فريق محلي يرسم الطريق على مهل',
      pageLead:
        'تأسس درب الأردن في جبل عمّان ليجمع بين دقة التنظيم ودفء الضيافة الأردنية دون قوالب جماعية مستعجلة.',
      storyHeading: 'لماذا أنشأنا درب الأردن؟',
      storyParagraphs: [
        'كثيراً ما تُختصر زيارة الأردن في سباق سريع بين الحافلات لالتقاط صورة سريعة عند الخزنة ثم المغادرة. أردنا أن نصمم مسارات تمنح الزائر صباحاً هادئاً في السيق قبل الزحام، وأمسية على الشاي البدوي في وادي رم، ووقتاً كافياً لفهم تاريخ جرش ومأدبا.',
        'ننسق كل رحلة مباشرة مع سائقين مرخصين وأدلاء يتقنون العربية والإنجليزية وعائلات تدير مخيمات مستدامة في الديسة ووادي موسى.'
      ],
      teamHeading: 'الوجوه التي ترافقك في الميدان',
      team: [
        {
          name: 'طارق المحيسن',
          role: 'مؤسس ومصمم المسارات — جبل عمّان',
          region: 'عمّان والمملكة',
          bio: 'عمل ١٢ عاماً في الإرشاد التراثي قبل أن يؤسس مكتب درب الأردن في شارع الرينبو.'
        },
        {
          name: 'سلمى الحديدي',
          role: 'منسقة الضيافة والإقامات البوتيكية',
          region: 'البحر الميت وجرش',
          bio: 'تختار الفنادق الصغيرة والمزارع التراثية التي تحافظ على طابع المكان وخدمة الضيف.'
        },
        {
          name: 'سلامة الزوايدة',
          role: 'شريك الرحلات الصحراوية والدفع الرباعي',
          region: 'محمية وادي رم',
          bio: 'ابن وادي رم وخبير مساراته الرملية وأوديته البعيدة بعيداً عن الطرق المزدحمة.'
        }
      ],
      principlesHeading: 'التزاماتنا في كل رحلة',
      principles: [
        {
          title: 'تمويل محلي مباشر',
          body: 'نعمل مع مبيت ومطاعم تديرها عائلات في وادي موسى والرم والعقبة.'
        },
        {
          title: 'حماية الأثر والصحراء',
          body: 'نلتزم بالمسارات المعتمدة داخل المحميات ونحد من البلاستيك أحادي الاستخدام.'
        },
        {
          title: 'وضوح قبل الحجز',
          body: 'نوضح ما تشمله الباقة وتذاكر الدخول مسبقاً بالدينار الأردني دون رسوم مخفية.'
        }
      ]
    },
    contact: {
      pageTitle: 'رتّب رحلتك معنا عبر واتساب',
      pageLead:
        'استعرض الرسالة الجاهزة بالأسفل — إذا أتيت من صفحة باقة أو الحاسبة فستجد اختيارك والتقدير مضافين تلقائياً.',
      builderHeading: 'منشئ استفسار واتساب المعبأ مسبقاً',
      requiredBadge: 'مطلوب',
      optionalBadge: 'اختياري',
      nameLabel: 'الاسم الكريم',
      namePlaceholder: 'مثال: ليلى خوري',
      nameRequiredError: 'يرجى إدخال اسمك لإرفاقه في طلب الرحلة.',
      dateLabel: 'تاريخ السفر المقترح',
      datePlaceholder: 'اختر تاريخاً مستقبلياً',
      dateFutureHint: 'الحجوزات متاحة للتواريخ المستقبلية فقط (بدءاً من الغد).',
      datePastError: 'يرجى اختيار تاريخ سفر في المستقبل.',
      dateClearLabel: 'مسح التاريخ',
      datePrevMonth: 'الشهر السابق',
      dateNextMonth: 'الشهر التالي',
      dateYearLabel: 'السنة',
      dateMonthLabel: 'الشهر',
      validationBanner: 'يرجى استكمال الحقول المميزة قبل إرسال الطلب.',
      packageLabel: 'الباقة المختارة',
      travelersLabel: 'عدد المسافرين',
      tierLabel: 'مستوى الإقامة',
      styleLabel: 'أسلوب الجولة',
      addonsLabel: 'الإضافات المختارة',
      estimateLabel: 'التقدير المبدئي بالدينار',
      notesLabel: 'ملاحظات إضافية',
      notesPlaceholder: 'أوقات الوصول، احتياجات غذائية، أو رغبة بإضافة يوم في العقبة...',
      previewHeading: 'معاينة رسالة واتساب',
      whatsappBtn: 'افتح الرسالة في واتساب',
      copyBtn: 'نسخ نص الاستفسار',
      copiedStatus: 'تم نسخ نص الرسالة إلى الحافظة.',
      studioHeading: 'مكتب جبل عمّان (عرض تجريبي)',
      addressLabel: 'العنوان',
      addressValue: 'بالقرب من شارع الرينبو، جبل عمّان، عمّان — الأردن',
      phoneLabel: 'واتساب والهاتف (رقم افتراضي)',
      hoursLabel: 'ساعات الاستقبال',
      hoursValue: 'الأحد – الخميس، ٩:٠٠ صباحاً – ٦:٠٠ مساءً بتوقيت عمّان',
      emailLabel: 'البريد التجريبي'
    },
    footer: {
      tagline: 'رحلات أردنية مصممة بعناية عبر البتراء، وادي رم، البحر الميت، جرش، والعقبة.',
      exploreHeading: 'تصفح',
      regionsHeading: 'أبرز المحطات',
      contactHeading: 'تواصل مباشر',
      copyright: '© ٢٠٢٦ درب الأردن — نموذج بورتفوليو تجريبي',
      madeBy: 'صُنع بواسطة حيدروف',
      nativeReviewNote: 'ملاحظة: النصوص العربية معدة للعرض وتخضع لمراجعة لغوية نهائية.'
    },
    breadcrumbs: {
      home: 'الرئيسية',
      destinations: 'الوجهات',
      packages: 'الباقات',
      about: 'من نحن',
      contact: 'تواصل معنا'
    }
  },
  en: {
    meta: {
      siteName: 'Darb Jordan',
      defaultTitle: 'Darb Jordan | Curated Journeys Across Petra, Wadi Rum & Jordan',
      defaultDescription:
        'Explore Petra, Wadi Rum, the Dead Sea, Jerash, and Aqaba with licensed Jordanian guides and a live JOD trip price estimator.',
      homeTitle: 'Darb Jordan | Cinematic Desert & Heritage Expeditions',
      homeDescription:
        'Unrushed private and small-group journeys across Jordan from Jerash and the Dead Sea to Petra, Wadi Rum, and Aqaba.',
      destinationsTitle: 'Destinations | Darb Jordan',
      destinationsDescription:
        'Discover Jordan’s five signature landscapes: Petra, Wadi Rum, the Dead Sea, Jerash, and the Gulf of Aqaba.',
      packagesTitle: 'Tour Packages & Price Estimator | Darb Jordan',
      packagesDescription:
        'Curated 2-to-7-day Jordan itineraries with transparent JOD estimation and direct WhatsApp trip planning.',
      aboutTitle: 'About Darb Jordan | Local Guides & Jabal Amman Studio',
      aboutDescription:
        'Meet our fictional Jabal Amman travel studio and the local Bedouin hosts and guides shaping our routes.',
      contactTitle: 'Contact & WhatsApp Inquiry | Darb Jordan',
      contactDescription:
        'Review your pre-filled tour selection and launch an instant WhatsApp inquiry with estimated JOD pricing.'
    },
    nav: {
      skipToContent: 'Skip to main content',
      primaryLabel: 'Primary navigation',
      home: 'Home',
      destinations: 'Destinations',
      packages: 'Packages',
      about: 'About',
      contact: 'Contact',
      switchToEn: 'English',
      switchToAr: 'العربية',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu'
    },
    demo: {
      badge: 'Demo mode',
      banner:
        'Demo mode: Fictional Jordan travel agency portfolio. JOD pricing and phone numbers are non-transactional samples.',
      estimatorNote:
        'Demo mode estimate only — illustrative JOD rates with no live payment or booking charge.',
      contactNote:
        'Demo mode: Generates a pre-filled WhatsApp message targeting a reserved fake demonstration number.',
      footerNote:
        'Portfolio demonstration for a fictional Jordan travel studio. All pricing and contact channels are illustrative.'
    },
    home: {
      heroTitle: 'From rose-red sandstone corridors to silent desert horizons',
      heroSubtitle:
        'Unrushed journeys across Jordan led by licensed local storytellers and Bedouin camp hosts from Jerash to Aqaba.',
      heroPrimaryCta: 'Explore tour packages',
      heroSecondaryCta: 'Estimate your trip',
      destinationsTitle: 'Five landscapes within a single drive',
      destinationsLead:
        'Roman colonnades in the north, mineral shores below sea level, carved Nabataean canyons, and Red Sea coral reefs.',
      viewAllDestinations: 'All Jordan destinations',
      packagesTitle: 'Curated multi-day itineraries',
      packagesLead:
        'Transparent starting rates in Jordanian Dinars with full control over pace, comfort tier, and private guides.',
      viewAllPackages: 'Browse all packages',
      ethosTitle: 'Rooted in Amman, hosted by the south',
      ethosBody:
        'From our Jabal Amman planning desk, we pair licensed Ministry of Tourism guides with family-run Bedouin camps and desert lodges so every route moves at human pace rather than tour-bus schedules.',
      ethosPoints: [
        {
          title: 'Transparent JOD budgeting',
          body: 'Adjust group size, stay tier, and experiences live before sending a single message.'
        },
        {
          title: 'Early-light timing',
          body: 'Dawn entries into Petra’s Siq and sunset ridges in Wadi Rum away from midday crowds.'
        },
        {
          title: 'Direct WhatsApp handoff',
          body: 'Your estimator configuration flows straight into a pre-filled trip inquiry.'
        }
      ],
      closingTitle: 'Ready to shape your route through Jordan?',
      closingBody:
        'Pick a starting itinerary or send your preferred travel dates on WhatsApp for a tailored day-by-day proposal.',
      closingCta: 'Prepare WhatsApp inquiry'
    },
    destinations: {
      pageTitle: 'Signature destinations across Jordan',
      pageLead:
        'Five contrasting regions connected by short scenic drives along the King’s Highway and Desert Highway.',
      backToAll: 'Back to all destinations',
      driveFromAmman: 'Drive from Amman',
      bestSeason: 'Best season',
      elevation: 'Elevation',
      coordinates: 'Coordinates',
      highlightsHeading: 'Key highlights',
      practicalTipHeading: 'Field note',
      galleryHeading: 'On the ground',
      relatedPackagesHeading: 'Tour packages visiting this region',
      exploreLabel: 'Explore destination',
      seasonGuideTitle: 'When to travel',
      seasons: [
        {
          name: 'Spring',
          months: 'March – May',
          note: 'Mild canyon mornings in Petra, wildflower hills around Jerash, and clear Wadi Rum evenings.'
        },
        {
          name: 'Autumn',
          months: 'September – November',
          note: 'Warm sandstone light, calm Red Sea waters in Aqaba, and comfortable desert treks.'
        },
        {
          name: 'Winter',
          months: 'December – February',
          note: 'Crisp desert air, sunny 22°C afternoons by the Dead Sea and Aqaba, and quiet ruins.'
        }
      ]
    },
    packages: {
      pageTitle: 'Jordan tour packages',
      pageLead:
        'Compare multi-day routes across the kingdom and tune your group size or accommodation level in the estimator below.',
      backToAll: 'Back to all packages',
      filterLabel: 'Filter packages by focus',
      filters: {
        all: 'All itineraries',
        signature: 'Complete circuits',
        desert: 'Desert & canyons',
        heritage: 'Heritage & Dead Sea',
        coastal: 'Petra & Red Sea'
      },
      daysUnit: 'days',
      nightsUnit: 'nights',
      startingFrom: 'Starting from',
      perPerson: 'per traveler',
      stopsHeading: 'Route stops',
      itineraryHeading: 'Day-by-day itinerary',
      dayLabel: 'Day',
      overnightLabel: 'Overnight',
      includedHeading: 'Included',
      excludedHeading: 'Not included',
      customizeHeading: 'Estimate & customize this tour',
      viewPackage: 'View itinerary',
      inquireDirect: 'Inquire on WhatsApp about this tour'
    },
    estimator: {
      heading: 'Tour price estimator',
      subheading:
        'Select an itinerary, group size, accommodation level, and optional experiences for a transparent JOD estimate.',
      packageLabel: 'Tour package',
      travelersLabel: 'Number of travelers',
      decreaseTravelers: 'Decrease travelers',
      increaseTravelers: 'Increase travelers',
      accommodationLabel: 'Accommodation tier',
      tiers: {
        heritage: {
          label: 'Heritage & Bedouin Camp',
          detail: 'Authentic desert camps & selected 3-star stays'
        },
        boutique: {
          label: 'Boutique 4-Star',
          detail: 'Design-led hotels near Petra and Aqaba bay'
        },
        luxury: {
          label: 'Luxury Desert Lodge',
          detail: 'Panoramic Wadi Rum domes & Dead Sea resorts'
        }
      },
      guideStyleLabel: 'Guide & transport style',
      styles: {
        shared: { label: 'Small group (shared)', detail: 'Up to 10 guests with licensed guide' },
        private: {
          label: 'Private 4x4 & guide',
          detail: 'Flexible departures and custom photo stops'
        }
      },
      addonsLabel: 'Optional experiences',
      addons: {
        airportTransfer: {
          label: 'Queen Alia Airport round-trip transfer',
          detail: 'Private driver meet & greet'
        },
        petraByNight: {
          label: 'Petra by Night candlelit walk',
          detail: 'Evening Siq & Treasury entry'
        },
        wadiRumStargaze: {
          label: 'Wadi Rum stargazing & sunset 4x4',
          detail: 'Guided desert astronomy evening'
        },
        aqabaSnorkel: {
          label: 'Aqaba coral reef boat & snorkel',
          detail: 'Full gear plus onboard lunch'
        }
      },
      estimatedTotalLabel: 'Estimated group total',
      perTravelerLabel: 'Estimated per traveler',
      durationLabel: 'Duration',
      baseStayLabel: 'Stays & core route',
      privateGuideLabel: 'Private 4x4 & guide',
      addonsTotalLabel: 'Selected add-ons',
      groupDiscountLabel: 'Group discount applied',
      includedLabel: 'Included',
      perPersonUnit: 'person',
      perDayUnit: 'day',
      perGroupUnit: 'group',
      baseRateTag: 'Base rate (1.0x)',
      whatsappCta: 'Send estimate on WhatsApp',
      contactCta: 'Continue to Contact page',
      resetCta: 'Reset options',
      savedNotice: 'Selections are saved locally in your browser while you browse.'
    },
    about: {
      pageTitle: 'Local planners who travel at desert pace',
      pageLead:
        'Based in Jabal Amman, Darb Jordan pairs licensed historians, mountain trail guides, and Wadi Rum hosts around unhurried logistics.',
      storyHeading: 'Why we built Darb Jordan',
      storyParagraphs: [
        'Too many Jordan itineraries rush guests down the Siq at noon and straight back onto a highway coach. We design routes around golden-hour stillness: entering Petra early, sharing cardamom tea over ember fires in Wadi Rum, and lingering at Jerash’s stone colonnades.',
        'Every departure is coordinated locally in Amman with Tourism Ministry–certified guides and family-owned camps across Wadi Musa and Disah.'
      ],
      teamHeading: 'The people guiding your route',
      team: [
        {
          name: 'Tariq Al-Mheisen',
          role: 'Founder & Lead Route Designer',
          region: 'Jabal Amman',
          bio: 'Guided heritage expeditions across Jordan for 12 years before opening our Rainbow Street desk.'
        },
        {
          name: 'Salma Al-Hadidi',
          role: 'Boutique Stays & Hospitality Lead',
          region: 'Dead Sea & Jerash',
          bio: 'Curates small sandstone guesthouses, eco-lodges, and community kitchens along the King’s Highway.'
        },
        {
          name: 'Salameh Al-Zawaideh',
          role: 'Desert Operations Partner',
          region: 'Wadi Rum Protected Area',
          bio: 'Wadi Rum native coordinating off-the-radar canyon routes, Bedouin dinners, and night sky camps.'
        }
      ],
      principlesHeading: 'How every departure operates',
      principles: [
        {
          title: 'Community-kept revenue',
          body: 'We partner directly with locally owned camps, drivers, and family tables in Wadi Musa and Disah.'
        },
        {
          title: 'Low-impact desert travel',
          body: 'Strict protected-area trail discipline, refillable water stations, and small group caps.'
        },
        {
          title: 'Clear JOD breakdown',
          body: 'Accommodation tiers, private guide fees, and add-ons itemized openly before booking.'
        }
      ]
    },
    contact: {
      pageTitle: 'Plan your Jordan trip on WhatsApp',
      pageLead:
        'Review or fine-tune your inquiry below. Package selections and JOD estimates carry over automatically from the estimator.',
      builderHeading: 'Pre-filled WhatsApp inquiry',
      requiredBadge: 'Required',
      optionalBadge: 'Optional',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Layla Khoury',
      nameRequiredError: 'Please enter your name before sending or copying the inquiry.',
      dateLabel: 'Preferred arrival date',
      datePlaceholder: 'Select a future arrival date',
      dateFutureHint: 'Bookings can only be scheduled for future dates (tomorrow onward).',
      datePastError: 'Please choose a future travel date.',
      dateClearLabel: 'Clear date',
      datePrevMonth: 'Previous month',
      dateNextMonth: 'Next month',
      dateYearLabel: 'Year',
      dateMonthLabel: 'Month',
      validationBanner: 'Please fix the highlighted field before continuing.',
      packageLabel: 'Selected tour package',
      travelersLabel: 'Travelers',
      tierLabel: 'Accommodation tier',
      styleLabel: 'Guide style',
      addonsLabel: 'Selected add-ons',
      estimateLabel: 'Estimated total (JOD)',
      notesLabel: 'Additional notes',
      notesPlaceholder: 'Flight arrival times, dietary preferences, or extra Aqaba nights...',
      previewHeading: 'WhatsApp message preview',
      whatsappBtn: 'Open in WhatsApp',
      copyBtn: 'Copy inquiry text',
      copiedStatus: 'Inquiry summary copied to clipboard.',
      studioHeading: 'Jabal Amman Desk (Demo)',
      addressLabel: 'Address',
      addressValue: 'Off Rainbow Street, Jabal Amman, Amman, Jordan',
      phoneLabel: 'WhatsApp & Phone (Demo number)',
      hoursLabel: 'Desk hours',
      hoursValue: 'Sunday – Thursday, 09:00 – 18:00 Amman time (GMT+3)',
      emailLabel: 'Demo email'
    },
    footer: {
      tagline:
        'Curated bilingual journeys across Petra, Wadi Rum, the Dead Sea, Jerash, and Aqaba.',
      exploreHeading: 'Explore',
      regionsHeading: 'Destinations',
      contactHeading: 'Direct desk',
      copyright: '© 2026 Darb Jordan — Portfolio Demonstration',
      madeBy: 'Made by hayderov',
      nativeReviewNote:
        'Note: Arabic copy is drafted for demo purposes and flagged for native review.'
    },
    breadcrumbs: {
      home: 'Home',
      destinations: 'Destinations',
      packages: 'Packages',
      about: 'About',
      contact: 'Contact'
    }
  }
};
