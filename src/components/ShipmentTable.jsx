import { Trash2, ArrowRight } from 'lucide-react';
import { SHIPMENT_STATUSES, CARGO_CATEGORIES } from '../data/mockShipments';

function getCategoryBadge(categoryName) {
  const found = CARGO_CATEGORIES.find((c) => c.name === categoryName);
  return found ? found.badgeClass : 'bg-slate-100 text-slate-700 border-slate-200';
}

function getStatusStyle(statusId) {
  const found = SHIPMENT_STATUSES.find((s) => s.id === statusId);
  return found ? found.badgeClass : 'bg-slate-100 text-slate-700 border-slate-200';
}

export default function ShipmentTable({ shipments, onStatusChange, onDelete }) {
  if (shipments.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
        Arama kriterlerinize uygun sevkiyat bulunamadı.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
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
          <tbody className="divide-y divide-slate-100">
            {shipments.map((item) => (
              <tr key={item.id} className="transition hover:bg-slate-50/70">
                <td className="px-4 py-3.5 font-mono text-xs font-bold text-indigo-600">
                  {item.trackingCode}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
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
                  <div className="font-medium text-slate-800">{item.vehicle}</div>
                  <div className="text-xs text-slate-500">{item.driver}</div>
                </td>
                <td className="px-4 py-3.5 text-right text-slate-700">
                  {Number(item.weightKg).toLocaleString('tr-TR')} kg
                </td>
                <td className="px-4 py-3.5 text-right font-semibold text-slate-900">
                  ₺{Number(item.cost).toLocaleString('tr-TR')}
                </td>
                <td className="px-4 py-3.5">
                  <select
                    value={item.status}
                    onChange={(e) => onStatusChange(item.id, e.target.value)}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium focus:outline-none ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {SHIPMENT_STATUSES.map((st) => (
                      <option key={st.id} value={st.id} className="bg-white text-slate-800">
                        {st.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    title="Sevkiyatı sil"
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
