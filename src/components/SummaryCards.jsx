import { Package, Truck, CheckCircle2, Wallet } from 'lucide-react';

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
      icon: Package,
      iconBg: 'bg-indigo-100 text-indigo-600',
    },
    {
      title: 'Aktif / Yolda',
      value: inTransitCount,
      subtitle: 'Güzergahtaki araçlar',
      icon: Truck,
      iconBg: 'bg-sky-100 text-sky-600',
    },
    {
      title: 'Teslim Edildi',
      value: deliveredCount,
      subtitle:
        totalCount > 0
          ? `%${Math.round((deliveredCount / totalCount) * 100)} tamamlanma`
          : 'Henüz kayıt yok',
      icon: CheckCircle2,
      iconBg: 'bg-emerald-100 text-emerald-600',
    },
    {
      title: 'Toplam Navlun',
      value: `₺${totalCost.toLocaleString('tr-TR')}`,
      subtitle: 'Kayıtlı sevkiyat bedeli',
      icon: Wallet,
      iconBg: 'bg-amber-100 text-amber-600',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {card.title}
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{card.value}</p>
              </div>
              <div className={`rounded-lg p-2.5 ${card.iconBg}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">{card.subtitle}</p>
          </div>
        );
      })}
    </section>
  );
}
