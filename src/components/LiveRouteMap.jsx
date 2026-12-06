import { useState } from 'react';
import { Radio, Navigation } from 'lucide-react';
import { SHIPMENT_STATUSES } from '../data/mockShipments';
import { CargoCategoryIcon } from './CustomIcons';

const CITY_COORDS = {
  istanbul: { name: 'İstanbul', x: 168, y: 86 },
  kocaeli: { name: 'Kocaeli', x: 205, y: 95 },
  bursa: { name: 'Bursa', x: 175, y: 122 },
  izmir: { name: 'İzmir', x: 105, y: 202 },
  eskisehir: { name: 'Eskişehir', x: 240, y: 150 },
  ankara: { name: 'Ankara', x: 325, y: 142 },
  antalya: { name: 'Antalya', x: 245, y: 282 },
  konya: { name: 'Konya', x: 320, y: 235 },
  mersin: { name: 'Mersin', x: 382, y: 295 },
  adana: { name: 'Adana', x: 422, y: 282 },
  kayseri: { name: 'Kayseri', x: 432, y: 192 },
  samsun: { name: 'Samsun', x: 445, y: 74 },
  gaziantep: { name: 'Gaziantep', x: 492, y: 286 },
  trabzon: { name: 'Trabzon', x: 582, y: 82 },
  diyarbakir: { name: 'Diyarbakır', x: 605, y: 245 },
  erzurum: { name: 'Erzurum', x: 645, y: 132 },
  van: { name: 'Van', x: 725, y: 205 },
};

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
  return CITY_COORDS.ankara;
}

function buildCurvePath(from, to) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const offset = Math.min(45, dist * 0.22);
  const cx = mx - (dy / dist) * offset;
  const cy = my + (dx / dist) * offset - 12;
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
            Canlı Rota & Filo Takip Haritası
          </h2>
          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-300 border border-sky-500/30">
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
                  stroke="rgba(148, 163, 184, 0.07)"
                  strokeWidth="1"
                />
              </pattern>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="800" height="360" fill="url(#mapGrid)" rx="12" />

            {/* Stilize Türkiye Lojistik Sınır Silueti */}
            <path
              d="M 78 95 L 122 72 L 165 76 L 210 72 L 265 68 L 340 58 L 415 54 L 485 68 L 560 72 L 642 64 L 718 82 L 752 122 L 742 175 L 756 225 L 718 266 L 652 272 L 585 282 L 520 298 L 465 304 L 422 296 L 385 312 L 325 305 L 258 296 L 195 288 L 122 272 L 88 228 L 82 176 L 96 135 Z"
              fill="rgba(30, 41, 59, 0.72)"
              stroke="rgba(56, 189, 248, 0.25)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Sabit Lojistik Hub Noktaları */}
            {Object.values(CITY_COORDS).map((city) => (
              <g key={city.name} className="pointer-events-none">
                <circle cx={city.x} cy={city.y} r="2.5" fill="rgba(148, 163, 184, 0.45)" />
                <text
                  x={city.x}
                  y={city.y + 12}
                  textAnchor="middle"
                  fontSize="9"
                  fill="rgba(148, 163, 184, 0.65)"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  {city.name}
                </text>
              </g>
            ))}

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
                      <circle r="5.5" fill="#38BDF8" fillOpacity="0.35">
                        <animateMotion dur="5.5s" repeatCount="indefinite" rotate="auto">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                      <circle r="3" fill="#FFFFFF">
                        <animateMotion dur="5.5s" repeatCount="indefinite" rotate="auto">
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
