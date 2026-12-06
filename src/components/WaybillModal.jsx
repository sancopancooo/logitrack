import { X, Printer, Truck } from 'lucide-react';
import { SHIPMENT_STATUSES, PRIORITIES } from '../data/mockShipments';

export default function WaybillModal({ shipment, onClose }) {
  if (!shipment) return null;

  const statusLabel =
    SHIPMENT_STATUSES.find((s) => s.id === shipment.status)?.label || shipment.status;
  const priorityLabel =
    PRIORITIES.find((p) => p.id === shipment.priority)?.label || 'Normal';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div
        id="printable-waybill"
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">LogiTrack Sevk İrsaliyesi</h2>
              <p className="text-xs text-slate-500">
                Düzenleme Tarihi: {new Date().toLocaleString('tr-TR')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="no-print rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
          <div>
            <p className="text-xs text-slate-500">Takip Kodu</p>
            <p className="font-mono text-base font-bold text-indigo-700">{shipment.trackingCode}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Güncel Durum / Öncelik</p>
            <p className="font-semibold text-slate-800">
              {statusLabel} • {priorityLabel}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Çıkış Noktası</p>
            <p className="font-semibold text-slate-800">{shipment.origin}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Varış Noktası</p>
            <p className="font-semibold text-slate-800">{shipment.destination}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Araç Plakası / Sürücü</p>
            <p className="font-semibold text-slate-800">
              {shipment.vehicle} — {shipment.driver}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Kategori</p>
            <p className="font-semibold text-slate-800">{shipment.category}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Yük Ağırlığı</p>
            <p className="font-semibold text-slate-800">
              {Number(shipment.weightKg).toLocaleString('tr-TR')} kg
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Navlun Bedeli</p>
            <p className="font-semibold text-slate-800">
              ₺{Number(shipment.cost).toLocaleString('tr-TR')}
            </p>
          </div>
        </div>

        {shipment.notes && (
          <div className="mt-4 rounded-xl border border-slate-200 p-3 text-xs text-slate-700">
            <span className="font-semibold">Operasyon Notu: </span>
            {shipment.notes}
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-dashed border-slate-300 pt-4 text-xs text-slate-500">
          <div>
            <p className="font-semibold text-slate-700">Teslim Eden (Depo / Sürücü)</p>
            <div className="mt-8 border-b border-slate-300" />
            <p className="mt-1">Ad Soyad / İmza</p>
          </div>
          <div>
            <p className="font-semibold text-slate-700">Teslim Alan (Alıcı)</p>
            <div className="mt-8 border-b border-slate-300" />
            <p className="mt-1">Ad Soyad / İmza</p>
          </div>
        </div>

        <div className="no-print mt-6 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Kapat
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            <Printer className="h-4 w-4" />
            Yazdır / PDF Kaydet
          </button>
        </div>
      </div>
    </div>
  );
}
