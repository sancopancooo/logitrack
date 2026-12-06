import { Wallet } from 'lucide-react';
import { StatusCustomIcon } from './CustomIcons';

export default function SummaryCards({ shipments }) {
  const totalCount = shipments.length;
  const inTransitCount = shipments.filter((s) => s.status === 'in_transit').length;
  const deliveredCount = shipments.filter((s) => s.status === 'delivered').length;
  const totalCost = shipments.reduce((sum, s) => sum + Number(s.cost || 0), 0);
  const totalWeight = shipments.reduce((sum, s) => sum + Number(s.weightKg || 0), 0);

  const cards = [
    {
      title: 'Toplam Sevkiyat',
      value: totalCount,
      subtitle: `${(totalWeight / 1000).toFixed(1)} ton toplam yük`,
      renderIcon: () => <StatusCustomIcon status="preparing" className="h-5 w-5" />,
      iconBg: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
    },
    {
      title: 'Aktif / Yolda',
      value: inTransitCount,
      subtitle: 'Güzergahtaki araçlar',
      renderIcon: () => <StatusCustomIcon status="in_transit" className="h-5 w-5" />,
      iconBg: 'bg-sky-100 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400',
    },
    {
      title: 'Teslim Edildi',
      value: deliveredCount,
      subtitle:
        totalCount > 0
          ? `%${Math.round((deliveredCount / totalCount) * 100)} tamamlanma`
          : 'Henüz kayıt yok',
      renderIcon: () => <StatusCustomIcon status="delivered" className="h-5 w-5" />,
      iconBg: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    {
      title: 'Toplam Navlun',
      value: `₺${totalCost.toLocaleString('tr-TR')}`,
      subtitle: 'Kayıtlı sevkiyat bedeli',
      renderIcon: () => <Wallet className="h-5 w-5" />,
      iconBg: 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {card.title}
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
                {card.value}
              </p>
            </div>
            <div className={`rounded-lg p-2.5 ${card.iconBg}`}>{card.renderIcon()}</div>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{card.subtitle}</p>
        </div>
      ))}
    </section>
  );
}
