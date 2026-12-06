import {
  MapPin,
  ArrowRight,
  Truck,
  User,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Weight,
} from 'lucide-react';
import { SHIPMENT_STATUSES, CARGO_CATEGORIES } from '../data/mockShipments';

const STATUS_ORDER = SHIPMENT_STATUSES.map((s) => s.id);

function getCategoryBadge(categoryName) {
  const found = CARGO_CATEGORIES.find((c) => c.name === categoryName);
  return found ? found.badgeClass : 'bg-slate-100 text-slate-700 border-slate-200';
}

export default function KanbanBoard({ shipments, onStatusChange, onDelete }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {SHIPMENT_STATUSES.map((column) => {
        const columnItems = shipments.filter((s) => s.status === column.id);

        return (
          <div
            key={column.id}
            className={`flex flex-col rounded-2xl border p-4 ${column.columnBg}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${column.dotClass}`} />
                <h3 className="text-sm font-semibold text-slate-800">{column.label}</h3>
              </div>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600 shadow-2xs">
                {columnItems.length}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3">
              {columnItems.length === 0 ? (
                <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-white/50 p-6 text-center text-xs text-slate-400">
                  Bu aşamada sevkiyat bulunmuyor.
                </div>
              ) : (
                columnItems.map((item) => {
                  const currentIndex = STATUS_ORDER.indexOf(item.status);
                  const prevStatus = currentIndex > 0 ? STATUS_ORDER[currentIndex - 1] : null;
                  const nextStatus =
                    currentIndex < STATUS_ORDER.length - 1 ? STATUS_ORDER[currentIndex + 1] : null;

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs transition hover:shadow-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-indigo-600">
                          {item.trackingCode}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getCategoryBadge(
                            item.category
                          )}`}
                        >
                          {item.category}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                        <span className="truncate">{item.origin}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                        <span className="truncate">{item.destination}</span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Truck className="h-3.5 w-3.5 text-slate-400" />
                          <span className="truncate font-medium">{item.vehicle}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          <span className="truncate">{item.driver}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Weight className="h-3.5 w-3.5 text-slate-400" />
                          <span>{Number(item.weightKg).toLocaleString('tr-TR')} kg</span>
                        </div>
                        <div className="font-semibold text-slate-800">
                          ₺{Number(item.cost).toLocaleString('tr-TR')}
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-1">
                          {prevStatus && (
                            <button
                              type="button"
                              onClick={() => onStatusChange(item.id, prevStatus)}
                              title="Önceki aşamaya al"
                              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100"
                            >
                              <ChevronLeft className="h-3.5 w-3.5" />
                              Geri
                            </button>
                          )}
                          {nextStatus && (
                            <button
                              type="button"
                              onClick={() => onStatusChange(item.id, nextStatus)}
                              title="Sonraki aşamaya geçir"
                              className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-medium text-indigo-700 transition hover:bg-indigo-100"
                            >
                              İlerle
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          title="Sevkiyatı sil"
                          className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
