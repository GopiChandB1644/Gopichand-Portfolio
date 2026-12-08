/* ==========================================================================
   01-DATA / PORTFOLIO-DATA — Central Dynamic Content Store
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Gopichand Bokkisam',
    primaryRole: 'Mobile App Developer',
    roles: [
      'Mobile App Developer',
      'Flutter & Dart Developer'
    ],
    email: 'gopichandbokkisam4@gmail.com',
    phone: '9030557223',
    location: 'Ongole, Andhra Pradesh',
    github: 'https://github.com/GopiChandB1644',
    metrics: [
      { value: 1617, suffix: '+', label: 'Dart Modules Shipped' },
      { value: 7, suffix: '', label: 'Mobile Apps Engineered' },
      { value: 2, suffix: ' Suites', label: 'Multi-App Mobility Ecosystems' }
    ]
  },

  experiences: [
    {
      role: 'Flutter Developer',
      company: 'Ozrit',
      type: 'Full-Time',
      isCurrent: true,
      period: 'August 2026 – Present',
      summary:
        'Leading cross-platform mobile feature delivery across production ride-hailing, driver fleet, and CRM applications.',
      bullets: [
        'Develop and maintain scalable cross-platform mobile applications using Flutter and Dart.',
        'Engineer responsive, reusable UI design systems aligned with product specifications.',
        'Integrate REST APIs with Dio, asynchronous data pipelines, JSON serialization, and real-time socket streams.',
        'Architect predictable state flows using Bloc/Cubit and Provider for complex multi-screen modules.',
        'Build real-world workflows covering ride booking, driver onboarding & KYC, CRM, and parcel logistics.',
        'Collaborate directly with backend engineers to align API contracts, debug edge cases, and boost app reliability.'
      ],
      tags: ['Flutter', 'Dart', 'BLoC / Cubit', 'Provider', 'REST APIs', 'Git']
    },
    {
      role: 'Flutter Developer Intern',
      company: 'Ozrit',
      type: 'Internship',
      isCurrent: false,
      period: 'May 2026 – July 2026',
      summary:
        'Transitioned from UI implementation into full feature ownership with Firebase and REST API integrations.',
      bullets: [
        'Developed core mobile application screens and end-to-end user flows in Flutter & Dart.',
        'Implemented reusable widget libraries, adaptive layouts, and structured navigation stacks.',
        'Integrated Firebase services and RESTful endpoints into production Flutter builds.',
        'Applied Provider state management for reactive data synchronization and UI state handling.',
        'Conducted systematic debugging, UI polish, and functional verification across devices.'
      ],
      tags: ['Flutter', 'Firebase', 'Provider', 'REST APIs', 'Navigation']
    },
    {
      role: 'Flutter Developer Intern',
      company: 'Venilla Industries',
      type: 'Internship',
      isCurrent: false,
      period: 'March 2026 – April 2026',
      summary:
        'Built strong mobile engineering fundamentals crafting responsive Flutter UI components and resolving bugs.',
      bullets: [
        'Contributed to Flutter mobile application development using clean, modular Dart code.',
        'Built responsive application screens using reusable custom Flutter widgets.',
        'Assisted in shipping new mobile features and refining existing UI/UX interactions.',
        'Diagnosed and resolved layout and runtime UI defects during active development sprints.'
      ],
      tags: ['Dart', 'Flutter UI', 'Responsive Layouts', 'Debugging']
    }
  ],

  ecosystems: [
    {
      id: 'eco-rutur',
      title: 'Rutur Mobility Platform',
      badge: 'Team Project • 2-App Ecosystem',
      description:
        'End-to-end ride-hailing suite inspired by Rapido & Uber, pairing a live passenger booking app with a high-reliability captain dispatch app.',
      apps: ['rygo_user (440 Dart files)', 'rygo_driver (397 Dart files)', 'Pusher Real-Time', 'Cashfree & Razorpay']
    },
    {
      id: 'eco-movon',
      title: 'Movonride 3-Sided Mobility Suite',
      badge: 'Team Project • 3-App Ecosystem',
      description:
        'Next-gen ride-sharing, parcel delivery, and fleet acquisition platform architected around Feature-First Clean Architecture & BLoC/Cubit.',
      apps: ['movonride_user (239 files)', 'movonride_driver (224 files)', 'movonride_agent (210 files)', 'Centrifuge + Pusher']
    }
  ],

  projects: [
    {
      id: 'rutur-user',
      category: 'team',
      ecosystem: 'Rutur Team Project',
      title: 'Rutur Rider (rygo_user)',
      subtitle: 'On-demand ride-sharing passenger app with live map tracking, fare estimation & multi-gateway checkout.',
      visualClass: 'visual-rutur',
      metricNum: '440',
      metricUnit: 'Dart Modules',
      architecture: 'GetX • Dio • Google Maps • Pusher',
      tech: ['Flutter', 'Google Maps', 'Pusher Channels', 'Cashfree / Razorpay', 'Firebase'],
      highlights: [
        'Real-time driver tracking with custom map markers & live polyline routing.',
        'Instant ride matching and status events powered by Pusher Channels.',
        'Dual payment gateway checkout integrating Cashfree PG & Razorpay.',
        'OTP SMS autofill, coupon UI, multi-language localization & Crashlytics.'
      ],
      deepDive: {
        role: 'Team Mobile Developer (Ozrit)',
        overview:
          'Engineered features across the passenger side of the Rutur ride-hailing platform, delivering smooth booking, live vehicle telemetry, and multi-payment checkout.',
        modules: ['Ride Booking & Scheduling', 'Live Map & Custom Markers', 'Cashfree & Razorpay Payments', 'SMS OTP Autofill & Auth', 'In-App Notifications & Audio Alerts'],
        packages: ['google_maps_flutter', 'dart_pusher_channels', 'dio', 'get', 'flutter_cashfree_pg_sdk', 'razorpay_flutter', 'firebase_crashlytics', 'lottie']
      }
    },
    {
      id: 'rutur-driver',
      category: 'team',
      ecosystem: 'Rutur Team Project',
      title: 'Rutur Driver (rygo_driver)',
      subtitle: 'Captain dispatch & earnings companion featuring background GPS, demand heatmaps & KYC verification.',
      visualClass: 'visual-rutur',
      metricNum: '397',
      metricUnit: 'Dart Modules',
      architecture: 'Foreground Service • Heatmaps • KYC',
      tech: ['Flutter', 'Foreground Task', 'Geolocator', 'Firebase FCM', 'Hive'],
      highlights: [
        'Persistent foreground background tracking & wakelock during active trips.',
        'Demand heatmap visualization, driver incentives & daily earnings ledger.',
        'End-to-end driver KYC document upload, bank account & fraud checks.',
        'Slide-to-accept ride actions with custom audio alerts & vibration cues.'
      ],
      deepDive: {
        role: 'Team Mobile Developer (Ozrit)',
        overview:
          'Built and maintained mission-critical captain workflows ensuring uninterrupted GPS updates, clear earnings breakdowns, and reliable trip state transitions.',
        modules: ['Driver KYC & Verification', 'Demand Heatmaps & Incentives', 'Earnings & Bank Settlement', 'Foreground Location Service', 'Fraud & Safety Controls'],
        packages: ['flutter_foreground_task', 'geolocator', 'flutter_polyline_points', 'wakelock_plus', 'just_audio', 'sliding_action_button', 'flutter_secure_storage']
      }
    },
    {
      id: 'movon-user',
      category: 'team',
      ecosystem: 'Movonride Team Project',
      title: 'Movonride User',
      subtitle: 'Feature-first ride & parcel booking app with SOS safety, live ETA & modular BLoC architecture.',
      visualClass: 'visual-movon',
      metricNum: '239',
      metricUnit: 'Dart Modules',
      architecture: 'Feature-First • BLoC/Cubit • Design System',
      tech: ['Flutter', 'BLoC / Cubit', 'Google Maps', 'Pusher', 'Parcel Flow'],
      highlights: [
        'Architected with clean separation across app/, core/design_system & features/.',
        'Supports both passenger ride hailing and point-to-point parcel delivery.',
        'Integrated safety SOS workflows, offers/coupons, wallet & trip activity.',
        'Real-time driver location streaming via Pusher & custom map markers.'
      ],
      deepDive: {
        role: 'Team Mobile Developer (Ozrit)',
        overview:
          'Delivered modular passenger and parcel booking flows inside a shared design system and BLoC/Cubit state layer for high maintainability.',
        modules: ['Ride & Parcel Booking', 'Safety & SOS Center', 'Wallet, Offers & Coupons', 'Live Map & Location Gate', 'Activity & Trip History'],
        packages: ['flutter_bloc', 'equatable', 'dio', 'google_maps_flutter', 'dart_pusher_channels', 'flutter_cashfree_pg_sdk', 'hive_flutter']
      }
    },
    {
      id: 'movon-driver',
      category: 'team',
      ecosystem: 'Movonride Team Project',
      title: 'Movonride Driver',
      subtitle: 'Captain operations app with digital ID card, ESI & wallet modules, registration & trip dispatch.',
      visualClass: 'visual-movon',
      metricNum: '224',
      metricUnit: 'Dart Modules',
      architecture: 'BLoC/Cubit • Clean Architecture • Realtime',
      tech: ['Flutter', 'flutter_bloc', 'Foreground Task', 'Pusher', 'Crashlytics'],
      highlights: [
        'Complete captain lifecycle: onboarding, registration, verification & digital ID.',
        'Real-time ride & parcel dispatch with foreground GPS and polyline routing.',
        'Dedicated earnings, referral, wallet & ESI welfare tracking modules.',
        'Automated in-app update prompts (`upgrader`) and offline connectivity gates.'
      ],
      deepDive: {
        role: 'Team Mobile Developer (Ozrit)',
        overview:
          'Engineered driver-facing modules under a strict feature-first BLoC architecture, keeping trip state transitions resilient under poor network conditions.',
        modules: ['Digital Captain ID Card', 'Registration & Verification', 'Ride & Parcel Execution', 'Earnings, Wallet & ESI', 'Referral & Support Center'],
        packages: ['flutter_bloc', 'flutter_foreground_task', 'google_maps_flutter', 'dart_pusher_channels', 'timelines_plus', 'upgrader', 'flutter_secure_storage']
      }
    },
    {
      id: 'movon-agent',
      category: 'team',
      ecosystem: 'Movonride Team Project',
      title: 'Movonride Agent',
      subtitle: 'Field-agent driver acquisition, onboarding CRM & commission analytics app with Centrifuge realtime.',
      visualClass: 'visual-movon',
      metricNum: '210',
      metricUnit: 'Dart Modules',
      architecture: 'GoRouter • BLoC/Cubit • Centrifuge',
      tech: ['Flutter', 'GoRouter', 'flutter_bloc', 'Centrifuge', 'Image Compress'],
      highlights: [
        'Streamlines field agent driver acquisition, KYC capture & onboarding pipelines.',
        'Live commission ledger & performance dashboards tracking onboarding targets.',
        'Real-time event synchronization over Centrifuge WebSocket client.',
        'Declarative routing with GoRouter and compressed document image uploads.'
      ],
      deepDive: {
        role: 'Team Mobile Developer (Ozrit)',
        overview:
          'Built the third pillar of the Movonride ecosystem empowering field agents to recruit, verify, and track driver onboarding commissions.',
        modules: ['Driver Acquisition & Add Driver', 'Commission & Earnings Ledger', 'Agent Performance Analytics', 'Document Capture & Compression', 'Notifications & Support'],
        packages: ['flutter_bloc', 'go_router', 'centrifuge', 'dio', 'flutter_image_compress', 'flutter_secure_storage', 'in_app_update_flutter']
      }
    },
    {
      id: 'keepremind',
      category: 'personal',
      ecosystem: 'Personal Flagship App',
      title: 'KeepRemind (KeepMate)',
      subtitle: 'Local-first personal document vault, OCR bill scanner & smart expiry reminder engine in 6 languages.',
      visualClass: 'visual-keepremind',
      metricNum: '107',
      metricUnit: 'Dart Modules',
      architecture: 'BLoC/Cubit • Drift SQLite • ML Kit OCR',
      tech: ['Flutter', 'Drift SQLite', 'ML Kit OCR', 'GoRouter', 'AES Backup'],
      repoUrl: 'https://github.com/GopiChandB1644/KeepMate',
      highlights: [
        'Local-first encrypted Drift + SQLite vault for bills, warranties & IDs.',
        'On-device Google ML Kit OCR + Syncfusion PDF parsing for expiry extraction.',
        'Encrypted `.kmb` backup container using AES + PBKDF2 + SHA-256 manifest.',
        'Localized across 6 languages (EN, HI, KN, ML, TA, TE) with local notifications.'
      ],
      deepDive: {
        role: 'Sole Creator & Architect',
        overview:
          'Designed and engineered end-to-end using Feature-First Clean Architecture. Built to let everyday users store critical records offline and never miss a warranty, bill, medicine, or document renewal.',
        modules: ['Document Vault & Scanner (OCR)', 'Deterministic Expiry Reminder Engine', 'Encrypted .kmb Backup & Restore', 'Medicine Care & Life Pocket', '6-Language Localization'],
        packages: ['flutter_bloc', 'go_router', 'drift', 'sqlite3_flutter_libs', 'google_mlkit_text_recognition', 'syncfusion_flutter_pdf', 'flutter_local_notifications', 'crypto', 'archive']
      }
    },
    {
      id: 'bizreview',
      category: 'personal',
      ecosystem: 'Personal Flagship App',
      title: 'BizReview',
      subtitle: 'Real-time local business discovery, listing management & verified customer review mobile app.',
      visualClass: 'visual-bizreview',
      metricNum: 'Cloud',
      metricUnit: 'Firebase Sync',
      architecture: 'Provider • Cloud Firestore • Firebase Auth',
      tech: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'Provider'],
      highlights: [
        'Dual authentication supporting Email/Password and Google Sign-In.',
        'Real-time Cloud Firestore streams for instant review & rating updates.',
        'Business listing creation, owner management & customer feedback workflows.',
        'User profile customization with Firebase Storage image upload pipelines.'
      ],
      deepDive: {
        role: 'Sole Creator & Developer',
        overview:
          'Built a complete consumer & business review experience backed by Firebase Authentication, Cloud Firestore, and Firebase Storage with reactive Provider state.',
        modules: ['Email & Google Authentication', 'Business Listings & Search', 'Real-Time Customer Reviews', 'Profile & Media Uploads', 'Provider State Layer'],
        packages: ['firebase_auth', 'google_sign_in', 'cloud_firestore', 'firebase_storage', 'provider', 'image_picker']
      }
    }
  ],

  skillGroups: [
    {
      icon: '📱',
      title: 'Core Mobile Engineering',
      skills: [
        { name: 'Flutter (Android & iOS)', level: 95 },
        { name: 'Dart (Null-Safe / Async)', level: 94 },
        { name: 'Responsive UI & Design Systems', level: 92 }
      ],
      chips: ['Custom Widgets', 'Slivers', 'Animations', 'Theme Switching']
    },
    {
      icon: '🧠',
      title: 'State & Architecture',
      skills: [
        { name: 'BLoC / Cubit', level: 92 },
        { name: 'Provider', level: 90 },
        { name: 'GetX & Clean Architecture', level: 88 }
      ],
      chips: ['Feature-First', 'GoRouter', 'Immutable States', 'DI Services']
    },
    {
      icon: '🗺️',
      title: 'Real-Time & Mobility',
      skills: [
        { name: 'Google Maps & Polylines', level: 90 },
        { name: 'Pusher & Centrifuge Sockets', level: 88 },
        { name: 'Foreground GPS & Heatmaps', level: 87 }
      ],
      chips: ['Geolocator', 'Geocoding', 'Wakelock', 'Custom Markers']
    },
    {
      icon: '🗄️',
      title: 'Data & Backend Sync',
      skills: [
        { name: 'REST APIs (Dio / HTTP / JSON)', level: 93 },
        { name: 'Firebase (Auth, Firestore, FCM)', level: 90 },
        { name: 'SQLite / Drift / Hive', level: 89 }
      ],
      chips: ['Crashlytics', 'Secure Storage', 'AES + PBKDF2', 'Offline-First']
    },
    {
      icon: '💳',
      title: 'Payments & Native SDKs',
      skills: [
        { name: 'Cashfree & Razorpay PG', level: 88 },
        { name: 'ML Kit OCR & PDF Parsing', level: 86 },
        { name: 'Local & Push Notifications', level: 91 }
      ],
      chips: ['SMS Autofill', 'Image Compress', '6-Lang i18n', 'In-App Review']
    },
    {
      icon: '🛠️',
      title: 'Engineering & Tooling',
      skills: [
        { name: 'Git & Branch Workflows', level: 90 },
        { name: 'Debugging & Profiling', level: 91 },
        { name: 'VS Code & Android Studio', level: 94 }
      ],
      chips: ['GitHub', 'Gitea', 'Build Runner', 'Flutter Lints']
    }
  ],

  education: [
    {
      year: '2025',
      score: '77.14%',
      meter: 77.14,
      degree: 'B.Tech — Electronics & Communication Engineering',
      school: 'Pace Institute of Technology and Sciences',
      board: 'Jawaharlal Nehru Technological University, Kakinada'
    },
    {
      year: '2021',
      score: '90.4%',
      meter: 90.4,
      degree: 'Intermediate — MPC (Mathematics, Physics, Chemistry)',
      school: 'Sri Chaitanya Junior College',
      board: 'Board of Intermediate Education, Andhra Pradesh'
    },
    {
      year: '2019',
      score: '95.0%',
      meter: 95,
      degree: 'Secondary School Certificate (SSC)',
      school: 'Nivedita EM High School',
      board: 'Board of Secondary Education, Andhra Pradesh'
    }
  ]
};
