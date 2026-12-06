import { useState } from 'react';
import {
  MapPin,
  ArrowRight,
  Truck,
  User,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Weight,
  GripVertical,
  Printer,
} from 'lucide-react';
import { SHIPMENT_STATUSES, CARGO_CATEGORIES, PRIORITIES, TRANSPORT_LEGS } from '../data/mockShipments';
import { CargoCategoryIcon } from './CustomIcons';

const STATUS_ORDER = SHIPMENT_STATUSES.map((s) => s.id);

function getCategoryBadge(categoryName) {
  const found = CARGO_CATEGORIES.find((c) => c.name === categoryName);
  return found ? found.badgeClass : 'bg-slate-100 text-slate-700 border-slate-200';
}

function getPriorityInfo(priorityId) {
  return PRIORITIES.find((p) => p.id === priorityId) || PRIORITIES[0];
}

function getLegInfo(legId) {
  return TRANSPORT_LEGS.find((l) => l.id === legId) || TRANSPORT_LEGS[2];
}

export default function KanbanBoard({
  shipments,
  onStatusChange,
  onDelete,
  onSelectShipment,
  onPrintWaybill,
}) {
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColumn !== columnId) {
      setDragOverColumn(columnId);
    }
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedId;
    if (id) {
      const target = shipments.find((s) => s.id === id);
      if (target && target.status !== columnId) {
        onStatusChange(id, columnId);
      }
    }
    setDraggedId(null);
    setDragOverColumn(null);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {SHIPMENT_STATUSES.map((column) => {
        const columnItems = shipments.filter((s) => s.status === column.id);
        const isOver = dragOverColumn === column.id;

        return (
          <div
            key={column.id}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={() => setDragOverColumn(null)}
            onDrop={(e) => handleDrop(e, column.id)}
            className={`flex flex-col rounded-2xl border p-4 transition-all ${column.columnBg} ${
              isOver ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-950' : ''
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${column.dotClass}`} />
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {column.label}
                </h3>
              </div>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600 shadow-2xs dark:bg-slate-800 dark:text-slate-300">
                {columnItems.length}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3">
              {columnItems.length === 0 ? (
                <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-white/50 p-6 text-center text-xs text-slate-400 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-500">
                  Bu aşamada sevkiyat bulunmuyor. Kartı buraya sürükleyebilirsiniz.
                </div>
              ) : (
                columnItems.map((item) => {
                  const currentIndex = STATUS_ORDER.indexOf(item.status);
                  const prevStatus = currentIndex > 0 ? STATUS_ORDER[currentIndex - 1] : null;
                  const nextStatus =
                    currentIndex < STATUS_ORDER.length - 1 ? STATUS_ORDER[currentIndex + 1] : null;
                  const priority = getPriorityInfo(item.priority);
                  const legInfo = getLegInfo(item.legType);
                  const isDragging = draggedId === item.id;

                  return (
                    <article
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, item.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => onSelectShipment(item)}
                      className={`cursor-pointer rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 ${
                        isDragging ? 'opacity-50 scale-[0.98]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <GripVertical className="h-3.5 w-3.5 cursor-grab text-slate-300 dark:text-slate-600" />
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
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getCategoryBadge(
                            item.category
                          )}`}
                        >
                          <CargoCategoryIcon category={item.category} className="h-3 w-3" />
                          {item.category}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${legInfo.badgeClass}`}
                        >
                          {legInfo.label}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                        <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                        <span className="truncate">{item.origin}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                        <span className="truncate">{item.destination}</span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Truck className="h-3.5 w-3.5 text-slate-400" />
                          <span className="truncate font-medium text-slate-700 dark:text-slate-300">
                            {item.vehicle}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          <span className="truncate">{item.driver}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Weight className="h-3.5 w-3.5 text-slate-400" />
                          <span>{Number(item.weightKg).toLocaleString('tr-TR')} kg</span>
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200">
                          ₺{Number(item.cost).toLocaleString('tr-TR')}
                        </div>
                      </div>

                      <div
                        className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-1">
                          {prevStatus && (
                            <button
                              type="button"
                              onClick={() => onStatusChange(item.id, prevStatus)}
                              title="Önceki aşamaya al"
                              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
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
                              className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-medium text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                            >
                              İlerle
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onPrintWaybill(item)}
                            title="Sevk İrsaliyesi Yazdır"
                            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                          >
                            <Printer className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(item.id)}
                            title="Sevkiyatı sil"
                            className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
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
