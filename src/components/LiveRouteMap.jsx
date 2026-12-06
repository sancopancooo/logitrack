import { useState } from 'react';
import { Radio, Navigation } from 'lucide-react';
import { SHIPMENT_STATUSES } from '../data/mockShipments';
import { CargoCategoryIcon } from './CustomIcons';

// 800x360 viewBox içinde gerçekçi Türkiye coğrafyasına göre konumlandırılmış iller
export const CITY_COORDS = {
  edirne: { name: 'Edirne', x: 74, y: 60 },
  tekirdag: { name: 'Tekirdağ', x: 102, y: 74 },
  istanbul: { name: 'İstanbul', x: 148, y: 76 },
  kocaeli: { name: 'Kocaeli', x: 176, y: 84 },
  sakarya: { name: 'Sakarya', x: 196, y: 86 },
  bursa: { name: 'Bursa', x: 150, y: 112 },
  balikesir: { name: 'Balıkesir', x: 118, y: 132 },
  canakkale: { name: 'Çanakkale', x: 78, y: 114 },
  izmir: { name: 'İzmir', x: 84, y: 186 },
  manisa: { name: 'Manisa', x: 106, y: 174 },
  aydin: { name: 'Aydın', x: 104, y: 218 },
  mugla: { name: 'Muğla', x: 120, y: 252 },
  denizli: { name: 'Denizli', x: 148, y: 224 },
  afyon: { name: 'Afyonkarahisar', x: 198, y: 184 },
  eskisehir: { name: 'Eskişehir', x: 214, y: 134 },
  zonguldak: { name: 'Zonguldak', x: 244, y: 66 },
  ankara: { name: 'Ankara', x: 296, y: 132 },
  konya: { name: 'Konya', x: 290, y: 226 },
  antalya: { name: 'Antalya', x: 216, y: 274 },
  mersin: { name: 'Mersin', x: 348, y: 286 },
  adana: { name: 'Adana', x: 392, y: 272 },
  hatay: { name: 'Hatay', x: 416, y: 312 },
  kahramanmaras: { name: 'Kahramanmaraş', x: 438, y: 248 },
  gaziantep: { name: 'Gaziantep', x: 468, y: 278 },
  sanliurfa: { name: 'Şanlıurfa', x: 526, y: 276 },
  kayseri: { name: 'Kayseri', x: 398, y: 188 },
  sivas: { name: 'Sivas', x: 454, y: 146 },
  samsun: { name: 'Samsun', x: 420, y: 66 },
  ordu: { name: 'Ordu', x: 472, y: 76 },
  trabzon: { name: 'Trabzon', x: 540, y: 78 },
  rize: { name: 'Rize', x: 572, y: 74 },
  malatya: { name: 'Malatya', x: 500, y: 204 },
  elazig: { name: 'Elazığ', x: 542, y: 194 },
  diyarbakir: { name: 'Diyarbakır', x: 586, y: 232 },
  mardin: { name: 'Mardin', x: 604, y: 268 },
  erzurum: { name: 'Erzurum', x: 618, y: 124 },
  kars: { name: 'Kars', x: 682, y: 102 },
  agri: { name: 'Ağrı', x: 702, y: 146 },
  van: { name: 'Van', x: 706, y: 204 },
};

const MAJOR_LABELS = new Set([
  'İstanbul',
  'İzmir',
  'Bursa',
  'Ankara',
  'Antalya',
  'Konya',
  'Mersin',
  'Adana',
  'Kayseri',
  'Gaziantep',
  'Samsun',
  'Trabzon',
  'Diyarbakır',
  'Erzurum',
  'Van',
  'Edirne',
]);

function normalizeTr(text) {
  return String(text || '')
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/\u0307/g, '')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

function resolveCityCoord(rawLocation) {
  const norm = normalizeTr(rawLocation);
  for (const [key, coord] of Object.entries(CITY_COORDS)) {
    if (norm.includes(key)) {
      return coord;
    }
  }
  // Bilinmeyen bir şehir adı girilirse metne göre deterministik bir koordinat üret
  let hash = 0;
  for (let i = 0; i < norm.length; i += 1) {
    hash = (hash * 31 + norm.charCodeAt(i)) % 10000;
  }
  return {
    name: rawLocation || 'Merkez',
    x: 150 + (hash % 480),
    y: 100 + ((hash >> 3) % 160),
  };
}

function buildCurvePath(from, to) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const offset = Math.min(42, dist * 0.2);
  const cx = mx - (dy / dist) * offset;
  const cy = my + (dx / dist) * offset - 10;
  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
}

export default function LiveRouteMap({ shipments, onSelectShipment }) {
  const [hoveredId, setHoveredId] = useState(null);

  const activeCount = shipments.filter((s) => s.status === 'in_transit').length;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-sm dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-900/70 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <h2 className="text-sm font-semibold tracking-wide text-white">
            Canlı Türkiye Rota & Filo Takip Haritası
          </h2>
          <span className="rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
            {activeCount} Aktif Araç
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Hazırlanıyor
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            Yolda (Canlı)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Teslim Edildi
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative p-4 lg:col-span-8">
          <svg
            viewBox="0 0 800 360"
            className="h-auto w-full select-none rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900"
            role="img"
            aria-label="Türkiye Lojistik Rota Haritası"
          >
            <defs>
              <pattern id="mapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.06)"
                  strokeWidth="1"
                />
              </pattern>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="800" height="360" fill="url(#mapGrid)" rx="12" />

            {/* Gerçekçi Türkiye Anadolu + Trakya Silueti */}
            <path
              d="M 52 54 L 84 44 L 116 52 L 138 62 L 146 72 L 134 80 L 116 84 L 94 94 L 74 102 L 60 90 L 54 70 Z"
              fill="rgba(30, 41, 59, 0.78)"
              stroke="rgba(56, 189, 248, 0.32)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M 150 74 L 176 72 L 210 66 L 248 56 L 288 46 L 332 48 L 368 42 L 404 54 L 434 62 L 478 68 L 522 72 L 568 68 L 614 56 L 648 64 L 682 78 L 716 96 L 738 118 L 728 148 L 746 174 L 742 204 L 754 234 L 732 254 L 696 264 L 652 268 L 616 276 L 568 282 L 518 286 L 468 292 L 432 296 L 424 326 L 404 326 L 402 294 L 382 284 L 348 294 L 316 306 L 284 304 L 254 282 L 216 282 L 184 294 L 154 276 L 116 272 L 88 258 L 74 236 L 82 212 L 68 194 L 76 172 L 64 152 L 66 128 L 82 114 L 106 106 L 132 102 L 146 92 L 150 74 Z"
              fill="rgba(30, 41, 59, 0.78)"
              stroke="rgba(56, 189, 248, 0.32)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Tuz Gölü ve Van Gölü detayları */}
            <ellipse
              cx="316"
              cy="178"
              rx="10"
              ry="16"
              transform="rotate(-18 316 178)"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="rgba(56, 189, 248, 0.22)"
              strokeWidth="1"
            />
            <path
              d="M 664 196 C 676 188, 696 190, 702 202 C 706 212, 692 220, 676 218 C 662 216, 654 204, 664 196 Z"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="rgba(56, 189, 248, 0.25)"
              strokeWidth="1"
            />

            {/* Sabit Lojistik Hub Noktaları */}
            {Object.values(CITY_COORDS).map((city) => {
              const showLabel = MAJOR_LABELS.has(city.name);
              return (
                <g key={city.name} className="pointer-events-none">
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={showLabel ? 2.5 : 1.6}
                    fill={showLabel ? 'rgba(148, 163, 184, 0.55)' : 'rgba(148, 163, 184, 0.25)'}
                  />
                  {showLabel && (
                    <text
                      x={city.x}
                      y={city.y + 12}
                      textAnchor="middle"
                      fontSize="8.5"
                      fill="rgba(148, 163, 184, 0.72)"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                    >
                      {city.name}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Sevkiyat Rotaları */}
            {shipments.map((item) => {
              const from = resolveCityCoord(item.origin);
              const to = resolveCityCoord(item.destination);
              const pathD = buildCurvePath(from, to);
              const pathId = `route-${item.id}`;
              const isHovered = hoveredId === item.id;

              const strokeColor =
                item.status === 'in_transit'
                  ? '#38BDF8'
                  : item.status === 'delivered'
                    ? '#34D399'
                    : '#FBBF24';

              return (
                <g
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelectShipment(item)}
                  className="cursor-pointer"
                >
                  <path
                    id={pathId}
                    d={pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isHovered ? 3.2 : item.status === 'in_transit' ? 2.2 : 1.6}
                    strokeDasharray={item.status === 'preparing' ? '5 5' : undefined}
                    strokeOpacity={isHovered ? 1 : item.status === 'delivered' ? 0.55 : 0.85}
                    filter={isHovered ? 'url(#glow)' : undefined}
                  />

                  <circle cx={from.x} cy={from.y} r="4" fill={strokeColor} />
                  <circle
                    cx={to.x}
                    cy={to.y}
                    r="4.5"
                    fill="#0F172A"
                    stroke={strokeColor}
                    strokeWidth="2"
                  />

                  {item.status === 'in_transit' && (
                    <g filter="url(#glow)">
                      <circle r="5.5" fill="#38BDF8" fillOpacity="0.32">
                        <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                      <circle r="2.8" fill="#FFFFFF">
                        <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Sağ Tarafta Canlı Filo Listesi */}
        <div className="flex flex-col border-t border-slate-800/80 bg-slate-900/40 p-4 lg:col-span-4 lg:border-l lg:border-t-0">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span className="flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-sky-400" />
              Rota Akışı
            </span>
            <span>{shipments.length} Kayıt</span>
          </div>

          <div className="flex max-h-[280px] flex-col gap-2 overflow-y-auto pr-1">
            {shipments.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                Haritada gösterilecek sevkiyat yok.
              </p>
            ) : (
              shipments.map((item) => {
                const statusInfo =
                  SHIPMENT_STATUSES.find((s) => s.id === item.status) || SHIPMENT_STATUSES[0];
                const isHovered = hoveredId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectShipment(item)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition ${
                      isHovered
                        ? 'border-sky-500/60 bg-sky-500/10'
                        : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-sky-400">
                        <CargoCategoryIcon category={item.category} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-xs font-bold text-sky-400">
                            {item.trackingCode}
                          </span>
                          <span className="truncate text-[11px] text-slate-400">
                            • {item.vehicle}
                          </span>
                        </div>
                        <p className="truncate text-xs font-medium text-slate-200">
                          {item.origin} → {item.destination}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`} />
                        {statusInfo.label}
                      </span>
                      {item.status === 'in_transit' && (
                        <Navigation className="h-3 w-3 text-sky-400" />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
