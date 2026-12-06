export const SHIPMENT_STATUSES = [
  {
    id: 'preparing',
    label: 'Yükleniyor',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    dotClass: 'bg-amber-500',
    columnBg: 'bg-amber-50/40 border-amber-200/70 dark:bg-amber-950/15 dark:border-amber-900/40',
  },
  {
    id: 'in_transit',
    label: 'Karayolunda',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    dotClass: 'bg-sky-500',
    columnBg: 'bg-sky-50/40 border-sky-200/70 dark:bg-sky-950/15 dark:border-sky-900/40',
  },
  {
    id: 'delivered',
    label: 'Teslim Edildi',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60',
    dotClass: 'bg-emerald-500',
    columnBg: 'bg-emerald-50/40 border-emerald-200/70 dark:bg-emerald-950/15 dark:border-emerald-900/40',
  },
];

export const TRANSPORT_LEGS = [
  {
    id: 'first_mile',
    label: 'İlk Taşıma',
    description: 'Fabrika / Depo → Terminal',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60',
  },
  {
    id: 'last_mile',
    label: 'Son Taşıma',
    description: 'Terminal → Şehir İçi / Depo',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/60',
  },
  {
    id: 'direct',
    label: 'Doğrudan Karayolu',
    description: 'Fabrika → Fabrika / Depo',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
];

export const CARGO_CATEGORIES = [
  {
    name: 'Elektronik',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60',
    barColor: 'bg-indigo-500',
  },
  {
    name: 'Gıda & Soğuk Zincir',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60',
    barColor: 'bg-teal-500',
  },
  {
    name: 'Tekstil',
    badgeClass: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-800/60',
    barColor: 'bg-pink-500',
  },
  {
    name: 'Sanayi & Yedek Parça',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    barColor: 'bg-slate-500',
  },
  {
    name: 'Medikal',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
    barColor: 'bg-rose-500',
  },
];

export const PRIORITIES = [
  {
    id: 'normal',
    label: 'Normal',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
  {
    id: 'urgent',
    label: 'Acil',
    badgeClass: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800/60',
  },
  {
    id: 'fragile',
    label: 'Hassas Yük',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800/60',
  },
];

export const INITIAL_SHIPMENTS = [
  {
    id: 'shp-1',
    trackingCode: 'TR-4821',
    legType: 'last_mile',
    origin: 'İstanbul (Halkalı Terminal)',
    destination: 'Kocaeli (Gebze Depo)',
    category: 'Sanayi & Yedek Parça',
    priority: 'normal',
    weightKg: 1450,
    cost: 8800,
    vehicle: '34 LGT 482',
    driver: 'Ahmet Yılmaz',
    status: 'in_transit',
    notes: 'Halkalı tren terminalinden indirilen konteyner Gebze OSB deposuna taşınıyor.',
    createdAt: '2026-12-05T09:30:00Z',
    history: [
      { status: 'preparing', timestamp: '2026-12-05T09:30:00Z', note: 'Trenden tahliye edilip tır dorsesine yüklendi.' },
      { status: 'in_transit', timestamp: '2026-12-05T13:15:00Z', note: 'Halkalı Terminal çıkışı yapıldı.' },
    ],
  },
  {
    id: 'shp-2',
    trackingCode: 'TR-4822',
    legType: 'first_mile',
    origin: 'Muğla (Milas Fabrika)',
    destination: 'İstanbul (Halkalı Terminal)',
    category: 'Elektronik',
    priority: 'fragile',
    weightKg: 1620,
    cost: 16400,
    vehicle: '48 KRG 109',
    driver: 'Mehmet Demir',
    status: 'in_transit',
    notes: 'Fabrikadan alınan ihracat yükü akşam trenine yetişmek üzere Halkalı Terminal\'e gidiyor.',
    createdAt: '2026-12-06T08:15:00Z',
    history: [
      { status: 'preparing', timestamp: '2026-12-06T08:15:00Z', note: 'Muğla fabrika rampasından yüklendi.' },
      { status: 'in_transit', timestamp: '2026-12-06T09:40:00Z', note: 'İstanbul Halkalı Terminali istikametinde.' },
    ],
  },
  {
    id: 'shp-3',
    trackingCode: 'TR-4819',
    legType: 'last_mile',
    origin: 'Mersin (Liman Terminali)',
    destination: 'Konya (Organize Depo)',
    category: 'Gıda & Soğuk Zincir',
    priority: 'urgent',
    weightKg: 3200,
    cost: 18500,
    vehicle: '33 FRG 774',
    driver: 'Caner Kaya',
    status: 'delivered',
    notes: 'Liman terminalinden alınıp +4°C soğuk zincirle Konya deposuna teslim edildi.',
    createdAt: '2026-12-04T14:20:00Z',
    history: [
      { status: 'preparing', timestamp: '2026-12-04T14:20:00Z', note: 'Mersin Liman Terminali\'nden teslim alındı.' },
      { status: 'in_transit', timestamp: '2026-12-04T17:00:00Z', note: 'Karayolu sevkiyatı başladı.' },
      { status: 'delivered', timestamp: '2026-12-05T08:45:00Z', note: 'Konya fabrika deposuna teslim tamamlandı.' },
    ],
  },
  {
    id: 'shp-4',
    trackingCode: 'TR-4825',
    legType: 'direct',
    origin: 'Gaziantep (Başpınar OSB)',
    destination: 'İstanbul (Hadımköy)',
    category: 'Tekstil',
    priority: 'normal',
    weightKg: 2100,
    cost: 21400,
    vehicle: '27 TXT 305',
    driver: 'Emre Şahin',
    status: 'preparing',
    notes: '42 koli askılı ürün doğrudan şehirlerarası karayolu ile sevk edilecek.',
    createdAt: '2026-12-05T16:45:00Z',
    history: [
      { status: 'preparing', timestamp: '2026-12-05T16:45:00Z', note: 'Gaziantep OSB rampasında yükleniyor.' },
    ],
  },
  {
    id: 'shp-5',
    trackingCode: 'TR-4827',
    legType: 'first_mile',
    origin: 'Ankara (Sincan OSB)',
    destination: 'Kocaeli (Köseköy Terminal)',
    category: 'Medikal',
    priority: 'urgent',
    weightKg: 680,
    cost: 11200,
    vehicle: '06 MED 912',
    driver: 'Selin Arslan',
    status: 'preparing',
    notes: 'Demiryolu aktarması için Köseköy Lojistik Terminali\'ne ilk taşıma.',
    createdAt: '2026-12-06T10:00:00Z',
    history: [
      { status: 'preparing', timestamp: '2026-12-06T10:00:00Z', note: 'Sincan tesisinde yükleme hazırlığı.' },
    ],
  },
];
