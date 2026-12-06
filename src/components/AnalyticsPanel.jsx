import { CARGO_CATEGORIES, SHIPMENT_STATUSES } from '../data/mockShipments';

export default function AnalyticsPanel({ shipments }) {
  const totalCost = shipments.reduce((sum, s) => sum + Number(s.cost || 0), 0);
  const totalCount = shipments.length || 1;

  const categoryStats = CARGO_CATEGORIES.map((cat) => {
    const items = shipments.filter((s) => s.category === cat.name);
    const cost = items.reduce((sum, s) => sum + Number(s.cost || 0), 0);
    const weight = items.reduce((sum, s) => sum + Number(s.weightKg || 0), 0);
    const percent = totalCost > 0 ? Math.round((cost / totalCost) * 100) : 0;
    return { ...cat, count: items.length, cost, weight, percent };
  }).sort((a, b) => b.cost - a.cost);

  const statusStats = SHIPMENT_STATUSES.map((st) => {
    const count = shipments.filter((s) => s.status === st.id).length;
    const percent = shipments.length > 0 ? Math.round((count / totalCount) * 100) : 0;
    return { ...st, count, percent };
  });

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Kategori Bazlı Navlun Dağılımı
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Toplam: ₺{totalCost.toLocaleString('tr-TR')}
          </span>
        </div>

        <div className="space-y-3">
          {categoryStats.map((cat) => (
            <div key={cat.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {cat.name}{' '}
                  <span className="text-slate-400 dark:text-slate-500">({cat.count} yük)</span>
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  ₺{cat.cost.toLocaleString('tr-TR')} ({cat.percent}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${cat.barColor}`}
                  style={{ width: `${cat.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Operasyon Aşamaları Özeti
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {shipments.length} sevkiyat
          </span>
        </div>

        <div className="mb-5 flex h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          {statusStats.map((st) => (
            <div
              key={st.id}
              title={`${st.label}: ${st.count}`}
              className={`h-full transition-all duration-500 ${st.dotClass}`}
              style={{ width: `${st.percent}%` }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {statusStats.map((st) => (
            <div
              key={st.id}
              className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <span className={`h-2 w-2 rounded-full ${st.dotClass}`} />
                <span>{st.label}</span>
              </div>
              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {st.count}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">%{st.percent} pay</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
