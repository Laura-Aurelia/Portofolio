// Simpan screenshot asli di public/projects, lalu isi screenshot, misalnya "/projects/hotel.png".
// Isi screenshotAlt dengan deskripsi gambar, githubUrl dengan URL repo, dan designUrl untuk Figma.
// Isi dengan URL profil GitHub Laura untuk mengaktifkan tautan di Contact.
export const githubProfileUrl = '';

export const projects = [
  {
    name: 'Transaction Engine', side: 'A', type: 'Transaction & Inventory Management API',
    posters: [{ file: 'transaction-engine.webp', alt: 'Transaction Engine poster showing the inventory dashboard and order management screens', width: 1448, height: 1086 }],
    mockup: '/projects/transaction.svg', mockupAlt: 'Order processing console with transaction steps and the read endpoint benchmark',
    screenshot: '', screenshotAlt: '', githubUrl: '', designUrl: '',
    tech: 'Laravel 12 · PHP · PostgreSQL · PHPUnit · Grafana k6 · Nginx',
    role: 'Backend Developer · Personal project',
    story: 'Two orders can arrive for the last item at the same moment. I wrapped order creation and stock changes in an ACID transaction and used row-level locks so each order sees the correct stock.',
    result: 'I checked stock consistency with 10 virtual users in k6. Three PHPUnit feature tests covered successful orders, insufficient stock, and rollback with 19 assertions. A separate load test on a read endpoint recorded 0% failed requests and a p95 response time of 66.54 ms.'
  },
  {
    name: 'Purnama Hotel', side: 'A', type: 'Hotel Reservation & Restaurant Ordering System',
    posters: [{ file: 'purnama-hotel.webp', alt: 'Purnama hospitality system poster with the staff dashboard, mobile app, reservations, and orders', width: 1536, height: 1024 }],
    mockup: '/projects/hotel.svg', mockupAlt: 'Room reservation calendar for hotel staff',
    screenshot: '', screenshotAlt: '', githubUrl: '', designUrl: '',
    tech: 'Laravel 12 · PHP · PostgreSQL · Katalon Studio', role: 'Backend Developer & QA Tester · Team of five',
    story: 'I built CRUD features for three dashboards so administrators, hotel staff, and restaurant staff could manage rooms, reservations, menus, and orders.',
    result: 'I automated functional checks in Katalon Studio across all three web roles, covering sign-in and the daily tasks staff carry out alongside the customer mobile app.'
  },
  {
    name: 'WellLearn', side: 'B', type: 'Adaptive Learning & Student Wellness App',
    posters: [{ file: 'welllearn.webp', alt: 'WellLearn poster featuring mobile learning, wellness check-ins, and the study timer', width: 1448, height: 1086 }],
    mockup: '/projects/welllearn.svg', mockupAlt: 'Mobile wellness check-in and Smart Study Timer',
    screenshot: '', screenshotAlt: '', githubUrl: '', designUrl: '',
    tech: 'Figma · FigJam · Design Thinking', role: 'UI/UX Designer · Team of three',
    story: 'Our team designed a learning app around three perspectives: the student planning a study session, the counselor offering support, and the parent following progress.',
    result: 'I worked on personas, flows, wireframes, and interactive prototypes for features including wellness check-ins and a Smart Study Timer. Our entry ranked 15th among 55 registered teams at INVENTION 2026.'
  },
  {
    name: 'Rumah Kreatif Toba', side: 'B', type: 'E-Commerce Website Redesign',
    posters: [{ file: 'rumah-kreatif-toba.webp', alt: 'Rumah Kreatif Toba redesign poster showing the storefront, catalogue, and checkout screens', width: 1672, height: 941 }],
    mockup: '/projects/toba-shop.svg', mockupAlt: 'Textile catalogue and shopping cart',
    screenshot: '', screenshotAlt: '', githubUrl: '', designUrl: '',
    tech: 'Figma · Heuristic evaluation · SUS', role: 'UI/UX Designer · Individual project',
    story: 'I evaluated the shopping experience against Nielsen’s ten heuristics and compared three e-commerce platforms. Ten respondents gave the original site a baseline System Usability Scale score of 64.5/100.',
    result: 'I redesigned nine screens from product browsing through payment confirmation, with a sitemap, user flows, and a shared visual style guide.'
  },
  {
    name: 'TOBA Educational Mobile Game', side: 'B', type: 'Cultural Exploration Game Research',
    posters: [{ file: 'toba-game.webp', alt: 'Game Toba educational mobile game poster showing Batak Toba culture exploration, trivia screens, design process, and tools', width: 1024, height: 682 }],
    mockup: '/projects/toba-game.svg', mockupAlt: 'Batak Toba cultural exploration quiz',
    screenshot: '', screenshotAlt: '', githubUrl: '', designUrl: '',
    tech: 'Unity 6 · C# · Go · PostgreSQL · Figma', role: 'Student Research Assistant · Institut Teknologi Del',
    story: 'I worked with lecturers and student researchers on an educational mobile game that introduces Batak Toba culture through exploration and quizzes.',
    result: 'My contribution spanned requirements analysis, interface design in Figma, and translating designs into interactive Unity screens with C#.'
  },
  {
    name: 'Eleven Florist & SMAN 1 Siantar Narumonda', side: 'B', type: 'Mobile & Web Frontend Projects',
    posters: [
      { label: 'Eleven Florist', file: 'eleven-florist.webp', alt: 'Eleven Florist poster showing mobile screens for the flower catalogue, product details, and cart', width: 1672, height: 941 },
      { label: 'SMAN 1', file: 'sman-1.webp', alt: 'SMAN 1 Siantar Narumonda poster showing the school homepage and news pages', width: 1672, height: 941 }
    ],
    mockup: '/projects/frontend.svg', mockupAlt: 'Eleven Florist mobile shop beside the school information website',
    screenshot: '', screenshotAlt: '', githubUrl: '', designUrl: '',
    schoolGithubUrl: '', // URL repo web sekolah; githubUrl di atas untuk Eleven Florist.
    tech: 'Flutter · Dart · Laravel · Bootstrap · MySQL', role: 'Frontend Developer · Two academic teams',
    story: 'For Eleven Florist, I built mobile screens for browsing flowers, managing a cart, checking out, and viewing orders. I also helped connect the frontend to the API.',
    result: 'For SMAN 1 Siantar Narumonda, I developed responsive public pages for school news, announcements, galleries, and contact information.'
  },
  {
    name: 'Firman Taylor', side: 'A', type: 'Tailoring Services & Product Ordering Website',
    posters: [{ file: 'firman-taylor.webp', alt: 'Firman Taylor poster showing the clothing catalogue, custom tailoring request form, and admin dashboard', width: 1672, height: 941 }],
    githubUrl: '', designUrl: '', role: 'Academic group project',
    story: 'Customers can browse ready-made clothing or submit their measurements and specifications for a custom order.',
    result: 'The admin dashboard brings together the product catalogue, customer records, and order tracking for both ready-made and custom clothing.'
  }
];
