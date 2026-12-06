import { useState, useMemo } from 'react';
import { Radio, Navigation } from 'lucide-react';
import { SHIPMENT_STATUSES, TRANSPORT_LEGS } from '../data/mockShipments';
import { TURKEY_PROVINCES, TURKEY_CITY_COORDS } from '../data/turkeyGeoData';
import { CargoCategoryIcon } from './CustomIcons';

export { TURKEY_CITY_COORDS as CITY_COORDS };

const LOCATION_ALIASES = {
  halkali: 'istanbul',
  hadimkoy: 'istanbul',
  tuzla: 'istanbul',
  kosekoy: 'kocaeli',
  gebze: 'kocaeli',
  ostim: 'ankara',
  sincan: 'ankara',
  marsandiz: 'ankara',
  milas: 'mugla',
  bodrum: 'mugla',
  baspinar: 'gaziantep',
  bicerova: 'izmir',
  alsancak: 'izmir',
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
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]/g, '');
}

function resolveCityCoord(rawLocation) {
  const norm = normalizeTr(rawLocation);
  for (const [alias, cityKey] of Object.entries(LOCATION_ALIASES)) {
    if (norm.includes(alias) && TURKEY_CITY_COORDS[cityKey]) {
      return TURKEY_CITY_COORDS[cityKey];
    }
  }
  for (const [key, coord] of Object.entries(TURKEY_CITY_COORDS)) {
    if (norm.includes(key)) {
      return coord;
    }
  }
  return TURKEY_CITY_COORDS.ankara;
}

function buildCurvePath(from, to) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const offset = Math.min(38, dist * 0.18);
  const cx = mx - (dy / dist) * offset;
  const cy = my + (dx / dist) * offset - 10;
  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
}

export default function LiveRouteMap({ shipments, onSelectShipment }) {
  const [hoveredId, setHoveredId] = useState(null);

  const activeCount = shipments.filter((s) => s.status === 'in_transit').length;

  // Haritada hap (pill) etiketi gösterilecek aktif şehirleri tekilleştir
  const activeCities = useMemo(() => {
    const map = new Map();
    shipments.forEach((s) => {
      const from = resolveCityCoord(s.origin);
      const to = resolveCityCoord(s.destination);
      if (from) map.set(from.name, from);
      if (to) map.set(to.name, to);
    });
    return Array.from(map.values());
  }, [shipments]);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
          </span>
          <h2 className="text-sm font-semibold tracking-wide text-slate-800 dark:text-slate-100">
            Karayolu İlk & Son Taşıma Haritası (Terminal ↔ Fabrika / Depo)
          </h2>
          <span className="rounded-full border border-amber-300/70 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300">
            {activeCount} Aktif Araç
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sky-600" />
            Hazırlanıyor
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Yolda (Canlı)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Teslim Edildi
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sol: Gerçek 81 İl Türkiye Kartografik Harita */}
        <div className="relative bg-[#DCE6EE] p-3 dark:bg-[#0B1526] lg:col-span-8">
          <svg
            viewBox="0 0 820 380"
            className="h-auto w-full select-none rounded-xl"
            role="img"
            aria-label="Gerçek Türkiye İlleri Lojistik Haritası"
          >
            <defs>
              <filter id="pillShadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.16" />
              </filter>
              <filter id="routeGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Deniz Arka Planı */}
            <rect width="820" height="380" className="fill-[#DCE6EE] dark:fill-[#0B1526]" rx="10" />

            {/* 81 İl Gerçek Sınırları */}
            <g>
              {TURKEY_PROVINCES.map((prov) => {
                const isActive = activeCities.some((c) => c.name === prov.name);
                return (
                  <path
                    key={prov.name}
                    d={prov.d}
                    className={
                      isActive
                        ? 'fill-[#FFFFFF] stroke-[#CBD5E1] transition-colors dark:fill-[#1E293B] dark:stroke-[#334155]'
                        : 'fill-[#F3F5F7] stroke-[#D5DDE5] transition-colors dark:fill-[#162032] dark:stroke-[#263348]'
                    }
                    strokeWidth="0.8"
                    strokeLinejoin="round"
                  />
                );
              })}
            </g>

            {/* Sevkiyat Rotaları (Kesikli Koridorlar + Hareketli Kamyon İkonları) */}
            {shipments.map((item) => {
              const from = resolveCityCoord(item.origin);
              const to = resolveCityCoord(item.destination);
              const pathD = buildCurvePath(from, to);
              const pathId = `route-${item.id}`;
              const isHovered = hoveredId === item.id;

              const strokeColor =
                item.status === 'in_transit'
                  ? '#D97706'
                  : item.status === 'delivered'
                    ? '#059669'
                    : '#0284C7';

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
                    strokeWidth={isHovered ? 2.8 : item.status === 'in_transit' ? 2 : 1.5}
                    strokeDasharray="5 4"
                    strokeOpacity={isHovered ? 1 : item.status === 'delivered' ? 0.55 : 0.85}
                    filter={isHovered ? 'url(#routeGlow)' : undefined}
                  />

                  {/* Başlangıç ve Varış Nokta Halkaları */}
                  <circle cx={from.x} cy={from.y} r="3.2" fill={strokeColor} />
                  <circle
                    cx={to.x}
                    cy={to.y}
                    r="3.8"
                    fill="#FFFFFF"
                    stroke={strokeColor}
                    strokeWidth="1.8"
                  />

                  {/* Yolda olan araçlar için referans görseldeki gibi halka dalgalı mini kamyon rozeti */}
                  {item.status === 'in_transit' && (
                    <g>
                      <circle r="15" fill="#D97706" fillOpacity="0.12">
                        <animateMotion dur="22s" repeatCount="indefinite">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                      <circle r="10.5" fill="#D97706" fillOpacity="0.22">
                        <animateMotion dur="22s" repeatCount="indefinite">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                      <g>
                        <animateMotion dur="22s" repeatCount="indefinite">
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                        <circle
                          r="7.5"
                          fill="#D97706"
                          stroke="#FFFFFF"
                          strokeWidth="1.4"
                          filter="url(#pillShadow)"
                        />
                        {/* Mini Kamyon İkonu */}
                        <path
                          d="M-4,-2.2 H1.2 V2 H-4 Z M1.2,-0.6 H3.4 L4.4,0.8 V2 H1.2 Z"
                          fill="#FFFFFF"
                        />
                        <circle cx="-2.4" cy="2.6" r="1" fill="#FFFFFF" />
                        <circle cx="2.6" cy="2.6" r="1" fill="#FFFFFF" />
                      </g>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Aktif Şehirler İçin Referans Görseldeki Gibi Beyaz Hap (Pill) Etiketler */}
            {activeCities.map((city) => {
              const labelWidth = Math.max(46, city.name.length * 6.4 + 16);
              const labelY = city.y - 20;
              return (
                <g key={city.name} className="pointer-events-none">
                  <line
                    x1={city.x}
                    y1={city.y - 4}
                    x2={city.x}
                    y2={labelY + 15}
                    stroke="#64748B"
                    strokeWidth="0.9"
                    strokeOpacity="0.55"
                  />
                  <rect
                    x={city.x - labelWidth / 2}
                    y={labelY}
                    width={labelWidth}
                    height="17"
                    rx="8.5"
                    className="fill-white dark:fill-slate-800"
                    filter="url(#pillShadow)"
                  />
                  <text
                    x={city.x}
                    y={labelY + 11.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    className="fill-slate-800 dark:fill-slate-100"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Sağ Tarafta Canlı Filo Listesi */}
        <div className="flex flex-col border-t border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-4 lg:border-l lg:border-t-0">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-amber-500" />
              Rota Akışı
            </span>
            <span>{shipments.length} Kayıt</span>
          </div>

          <div className="flex max-h-[305px] flex-col gap-2 overflow-y-auto pr-1">
            {shipments.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                Haritada gösterilecek sevkiyat yok.
              </p>
            ) : (
              shipments.map((item) => {
                const statusInfo =
                  SHIPMENT_STATUSES.find((s) => s.id === item.status) || SHIPMENT_STATUSES[0];
                const legInfo =
                  TRANSPORT_LEGS.find((l) => l.id === item.legType) || TRANSPORT_LEGS[2];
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
                        ? 'border-amber-400 bg-amber-50/70 shadow-xs dark:border-amber-600 dark:bg-amber-950/30'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-indigo-600 dark:bg-slate-800 dark:text-sky-400">
                        <CargoCategoryIcon category={item.category} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-xs font-bold text-indigo-600 dark:text-sky-400">
                            {item.trackingCode}
                          </span>
                          <span className="truncate text-[11px] text-slate-400">
                            • {item.vehicle}
                          </span>
                        </div>
                        <p className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                          {item.origin} → {item.destination}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold ${legInfo.badgeClass}`}
                      >
                        {legInfo.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600 dark:text-slate-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`} />
                        {statusInfo.label}
                      </span>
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
