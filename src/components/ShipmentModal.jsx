import { useState } from 'react';
import { X } from 'lucide-react';
import { CARGO_CATEGORIES, SHIPMENT_STATUSES } from '../data/mockShipments';

function generateTrackingCode() {
  return `TR-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function ShipmentModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    trackingCode: generateTrackingCode(),
    origin: '',
    destination: '',
    category: CARGO_CATEGORIES[0].name,
    weightKg: '',
    cost: '',
    vehicle: '',
    driver: '',
    status: 'preparing',
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.origin.trim() || !formData.destination.trim() || !formData.vehicle.trim()) {
      setError('Lütfen çıkış noktası, varış noktası ve araç plakasını doldurun.');
      return;
    }

    onAdd({
      id: `shp-${Date.now()}`,
      trackingCode: formData.trackingCode.trim() || generateTrackingCode(),
      origin: formData.origin.trim(),
      destination: formData.destination.trim(),
      category: formData.category,
      weightKg: Number(formData.weightKg) || 0,
      cost: Number(formData.cost) || 0,
      vehicle: formData.vehicle.trim().toUpperCase(),
      driver: formData.driver.trim() || 'Atanmadı',
      status: formData.status,
      createdAt: new Date().toISOString(),
    });

    setFormData({
      trackingCode: generateTrackingCode(),
      origin: '',
      destination: '',
      category: CARGO_CATEGORIES[0].name,
      weightKg: '',
      cost: '',
      vehicle: '',
      driver: '',
      status: 'preparing',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Yeni Sevkiyat Oluştur</h2>
            <p className="text-xs text-slate-500">Sevkiyat bilgileri tarayıcınızda otomatik saklanır.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Takip Kodu</label>
              <input
                type="text"
                name="trackingCode"
                value={formData.trackingCode}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Başlangıç Durumu</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {SHIPMENT_STATUSES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Çıkış Noktası *</label>
              <input
                type="text"
                name="origin"
                placeholder="Örn: İstanbul (Tuzla)"
                value={formData.origin}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Varış Noktası *</label>
              <input
                type="text"
                name="destination"
                placeholder="Örn: Ankara (Ostim)"
                value={formData.destination}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label className="mb-1 block text-xs font-medium text-slate-700">Yük Kategorisi</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {CARGO_CATEGORIES.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Ağırlık (kg)</label>
              <input
                type="number"
                name="weightKg"
                min="0"
                placeholder="1200"
                value={formData.weightKg}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Navlun (₺)</label>
              <input
                type="number"
                name="cost"
                min="0"
                placeholder="9500"
                value={formData.cost}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Araç Plakası *</label>
              <input
                type="text"
                name="vehicle"
                placeholder="34 ABC 123"
                value={formData.vehicle}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm uppercase focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Sürücü Adı</label>
              <input
                type="text"
                name="driver"
                placeholder="Örn: Ahmet Yılmaz"
                value={formData.driver}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              İptal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700"
            >
              Sevkiyatı Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
