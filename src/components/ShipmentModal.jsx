import { useState } from 'react';
import { X } from 'lucide-react';
import { CARGO_CATEGORIES, PRIORITIES, SHIPMENT_STATUSES, TRANSPORT_LEGS } from '../data/mockShipments';
import { CITY_COORDS } from './LiveRouteMap';

const CITY_NAMES = Object.values(CITY_COORDS).map((c) => c.name);

function generateTrackingCode() {
  return `TR-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function ShipmentModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    trackingCode: generateTrackingCode(),
    origin: '',
    destination: '',
    category: CARGO_CATEGORIES[0].name,
    legType: 'last_mile',
    priority: 'normal',
    weightKg: '',
    cost: '',
    vehicle: '',
    driver: '',
    status: 'preparing',
    notes: '',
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

    const now = new Date().toISOString();
    onAdd({
      id: `shp-${Date.now()}`,
      trackingCode: formData.trackingCode.trim() || generateTrackingCode(),
      origin: formData.origin.trim(),
      destination: formData.destination.trim(),
      category: formData.category,
      legType: formData.legType,
      priority: formData.priority,
      weightKg: Number(formData.weightKg) || 0,
      cost: Number(formData.cost) || 0,
      vehicle: formData.vehicle.trim().toUpperCase(),
      driver: formData.driver.trim() || 'Atanmadı',
      status: formData.status,
      notes: formData.notes.trim(),
      createdAt: now,
      history: [
        {
          status: formData.status,
          timestamp: now,
          note: 'Sevkiyat kaydı oluşturuldu.',
        },
      ],
    });

    setFormData({
      trackingCode: generateTrackingCode(),
      origin: '',
      destination: '',
      category: CARGO_CATEGORIES[0].name,
      legType: 'last_mile',
      priority: 'normal',
      weightKg: '',
      cost: '',
      vehicle: '',
      driver: '',
      status: 'preparing',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Yeni Sevkiyat Oluştur
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sevkiyat bilgileri tarayıcınızda otomatik saklanır.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Takip Kodu
              </label>
              <input
                type="text"
                name="trackingCode"
                value={formData.trackingCode}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Başlangıç Durumu
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {SHIPMENT_STATUSES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Taşıma Türü (Karayolu)
              </label>
              <select
                name="legType"
                value={formData.legType}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {TRANSPORT_LEGS.map((leg) => (
                  <option key={leg.id} value={leg.id}>
                    {leg.label} ({leg.description})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Öncelik
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Çıkış Noktası *
              </label>
              <input
                type="text"
                name="origin"
                list="tr-cities"
                placeholder="Örn: İstanbul (Tuzla)"
                value={formData.origin}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Varış Noktası *
              </label>
              <input
                type="text"
                name="destination"
                list="tr-cities"
                placeholder="Örn: Ankara (Ostim)"
                value={formData.destination}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <datalist id="tr-cities">
              {CITY_NAMES.map((city) => (
                <option key={city} value={city} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Yük Kategorisi
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {CARGO_CATEGORIES.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Ağırlık (kg)
              </label>
              <input
                type="number"
                name="weightKg"
                min="0"
                placeholder="1200"
                value={formData.weightKg}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Navlun (₺)
              </label>
              <input
                type="number"
                name="cost"
                min="0"
                placeholder="9500"
                value={formData.cost}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Araç Plakası *
              </label>
              <input
                type="text"
                name="vehicle"
                placeholder="34 ABC 123"
                value={formData.vehicle}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm uppercase focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Sürücü Adı
              </label>
              <input
                type="text"
                name="driver"
                placeholder="Örn: Ahmet Yılmaz"
                value={formData.driver}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Operasyon Notu
            </label>
            <input
              type="text"
              name="notes"
              placeholder="İsteğe bağlı teslimat veya yükleme notu..."
              value={formData.notes}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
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
