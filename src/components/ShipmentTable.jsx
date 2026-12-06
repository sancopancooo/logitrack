import { Trash2, ArrowRight, Printer } from 'lucide-react';
import { SHIPMENT_STATUSES, CARGO_CATEGORIES, PRIORITIES } from '../data/mockShipments';

function getCategoryBadge(categoryName) {
  const found = CARGO_CATEGORIES.find((c) => c.name === categoryName);
  return found ? found.badgeClass : 'bg-slate-100 text-slate-700 border-slate-200';
}

function getStatusStyle(statusId) {
  const found = SHIPMENT_STATUSES.find((s) => s.id === statusId);
  return found ? found.badgeClass : 'bg-slate-100 text-slate-700 border-slate-200';
}

function getPriorityInfo(priorityId) {
  return PRIORITIES.find((p) => p.id === priorityId) || PRIORITIES[0];
}

export default function ShipmentTable({
  shipments,
  onStatusChange,
  onDelete,
  onSelectShipment,
  onPrintWaybill,
}) {
  if (shipments.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        Arama kriterlerinize uygun sevkiyat bulunamadı.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <th className="px-4 py-3.5">Takip No</th>
              <th className="px-4 py-3.5">Güzergah</th>
              <th className="px-4 py-3.5">Kategori</th>
              <th className="px-4 py-3.5">Araç / Sürücü</th>
              <th className="px-4 py-3.5 text-right">Ağırlık</th>
              <th className="px-4 py-3.5 text-right">Navlun</th>
              <th className="px-4 py-3.5">Durum</th>
              <th className="px-4 py-3.5 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {shipments.map((item) => {
              const priority = getPriorityInfo(item.priority);
              return (
                <tr
                  key={item.id}
                  onClick={() => onSelectShipment(item)}
                  className="cursor-pointer transition hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {item.trackingCode}
                      </span>
                      {item.priority && item.priority !== 'normal' && (
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${priority.badgeClass}`}
                        >
                          {priority.label}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                      <span>{item.origin}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      <span>{item.destination}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${getCategoryBadge(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {item.vehicle}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{item.driver}</div>
                  </td>
                  <td className="px-4 py-3.5 text-right text-slate-700 dark:text-slate-300">
                    {Number(item.weightKg).toLocaleString('tr-TR')} kg
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-slate-900 dark:text-slate-100">
                    ₺{Number(item.cost).toLocaleString('tr-TR')}
                  </td>
                  <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={item.status}
                      onChange={(e) => onStatusChange(item.id, e.target.value)}
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium focus:outline-none ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {SHIPMENT_STATUSES.map((st) => (
                        <option
                          key={st.id}
                          value={st.id}
                          className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100"
                        >
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onPrintWaybill(item)}
                        title="Sevk İrsaliyesi Yazdır"
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                      >
                        <Printer className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Sevkiyatı sil"
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
