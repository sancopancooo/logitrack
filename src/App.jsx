import { useState, useMemo, useEffect, useRef } from 'react';
import { Plus, Sun, Moon } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_SHIPMENTS, SHIPMENT_STATUSES } from './data/mockShipments';
import { BrandLogoIcon } from './components/CustomIcons';
import SummaryCards from './components/SummaryCards';
import FilterBar from './components/FilterBar';
import LiveRouteMap from './components/LiveRouteMap';
import AnalyticsPanel from './components/AnalyticsPanel';
import KanbanBoard from './components/KanbanBoard';
import ShipmentTable from './components/ShipmentTable';
import ShipmentModal from './components/ShipmentModal';
import ShipmentDrawer from './components/ShipmentDrawer';
import WaybillModal from './components/WaybillModal';
import Toast from './components/Toast';

export default function App() {
  const [shipments, setShipments] = useLocalStorage('logitrack_shipments_v3', INITIAL_SHIPMENTS);
  const [darkMode, setDarkMode] = useLocalStorage('logitrack_dark_mode', false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLeg, setSelectedLeg] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('kanban');
  const [showMap, setShowMap] = useState(true);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [waybillShipment, setWaybillShipment] = useState(null);

  const [toast, setToast] = useState(null);
  const lastDeletedRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(darkMode));
  }, [darkMode]);

  const showToast = (message, canUndo = false) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, canUndo });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      lastDeletedRef.current = null;
    }, 4500);
  };

  const filteredShipments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = shipments.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesLeg =
        selectedLeg === 'all' || (item.legType || 'direct') === selectedLeg;
      const matchesQuery =
        !query ||
        item.trackingCode.toLowerCase().includes(query) ||
        item.origin.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query) ||
        item.vehicle.toLowerCase().includes(query) ||
        item.driver.toLowerCase().includes(query);
      return matchesCategory && matchesLeg && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'cost_desc') return Number(b.cost || 0) - Number(a.cost || 0);
      if (sortBy === 'weight_desc') return Number(b.weightKg || 0) - Number(a.weightKg || 0);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [shipments, searchQuery, selectedCategory, selectedLeg, sortBy]);

  const getStatusLabel = (statusId) => {
    return SHIPMENT_STATUSES.find((s) => s.id === statusId)?.label || statusId;
  };

  const handleAddShipment = (newShipment) => {
    setShipments((prev) => [newShipment, ...prev]);
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLeg('all');
    setShowMap(true);
    showToast(`${newShipment.trackingCode} sevkiyatı oluşturuldu ve haritaya eklendi.`);
  };

  const handleStatusChange = (id, newStatus) => {
    const now = new Date().toISOString();
    let updatedCode = '';
    setShipments((prev) =>
      prev.map((item) => {
        if (item.id !== id || item.status === newStatus) return item;
        updatedCode = item.trackingCode;
        const nextHistory = [
          ...(item.history || []),
          {
            status: newStatus,
            timestamp: now,
            note: `Durum "${getStatusLabel(newStatus)}" olarak güncellendi.`,
          },
        ];
        return { ...item, status: newStatus, history: nextHistory };
      })
    );
    if (updatedCode) {
      showToast(`${updatedCode} → ${getStatusLabel(newStatus)}`);
    }
  };

  const handleSaveShipment = (updated) => {
    const now = new Date().toISOString();
    setShipments((prev) =>
      prev.map((item) => {
        if (item.id !== updated.id) return item;
        const statusChanged = item.status !== updated.status;
        const nextHistory = statusChanged
          ? [
              ...(item.history || []),
              {
                status: updated.status,
                timestamp: now,
                note: `Durum "${getStatusLabel(updated.status)}" olarak güncellendi.`,
              },
            ]
          : item.history || [];
        return { ...updated, history: nextHistory };
      })
    );
    showToast(`${updated.trackingCode} bilgileri güncellendi.`);
  };

  const handleDeleteShipment = (id) => {
    const target = shipments.find((item) => item.id === id);
    if (!target) return;
    lastDeletedRef.current = target;
    setShipments((prev) => prev.filter((item) => item.id !== id));
    showToast(`${target.trackingCode} silindi.`, true);
  };

  const handleUndoDelete = () => {
    if (!lastDeletedRef.current) return;
    const restored = lastDeletedRef.current;
    lastDeletedRef.current = null;
    setShipments((prev) => [restored, ...prev]);
    setToast(null);
    showToast(`${restored.trackingCode} geri yüklendi.`);
  };

  const handleResetDemo = () => {
    setShipments(INITIAL_SHIPMENTS);
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLeg('all');
    setSortBy('newest');
    showToast('Örnek sevkiyat verileri yüklendi.');
  };

  const handleExportCsv = () => {
    const headers = [
      'Takip Kodu',
      'Durum',
      'Öncelik',
      'Çıkış',
      'Varış',
      'Kategori',
      'Araç Plakası',
      'Sürücü',
      'Ağırlık (kg)',
      'Navlun (TL)',
      'Notlar',
    ];

    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredShipments.map((s) =>
      [
        s.trackingCode,
        getStatusLabel(s.status),
        s.priority || 'normal',
        s.origin,
        s.destination,
        s.category,
        s.vehicle,
        s.driver,
        s.weightKg,
        s.cost,
        s.notes || '',
      ]
        .map(escapeCell)
        .join(';')
    );

    const csvContent = '\uFEFF' + [headers.map(escapeCell).join(';'), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `logitrack-sevkiyatlar-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`${filteredShipments.length} sevkiyat CSV olarak indirildi.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogoIcon className="h-10 w-10 shrink-0 drop-shadow-xs" />
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                LogiTrack
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Karayolu İlk & Son Taşıma Takip Paneli
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              title={darkMode ? 'Açık temaya geç' : 'Karanlık temaya geç'}
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <Plus className="h-4 w-4" />
              Yeni Sevkiyat
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards shipments={shipments} />

        {showMap && (
          <LiveRouteMap
            shipments={filteredShipments}
            onSelectShipment={setSelectedShipment}
          />
        )}

        {showAnalytics && <AnalyticsPanel shipments={filteredShipments} />}

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedLeg={selectedLeg}
          onLegChange={setSelectedLeg}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          showMap={showMap}
          onToggleMap={() => setShowMap((prev) => !prev)}
          showAnalytics={showAnalytics}
          onToggleAnalytics={() => setShowAnalytics((prev) => !prev)}
          onExportCsv={handleExportCsv}
          onResetDemo={handleResetDemo}
        />

        {viewMode === 'kanban' ? (
          <KanbanBoard
            shipments={filteredShipments}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteShipment}
            onSelectShipment={setSelectedShipment}
            onPrintWaybill={setWaybillShipment}
          />
        ) : (
          <ShipmentTable
            shipments={filteredShipments}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteShipment}
            onSelectShipment={setSelectedShipment}
            onPrintWaybill={setWaybillShipment}
          />
        )}
      </main>

      <ShipmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddShipment}
      />

      <ShipmentDrawer
        shipment={selectedShipment}
        onClose={() => setSelectedShipment(null)}
        onSave={handleSaveShipment}
        onDelete={handleDeleteShipment}
        onPrintWaybill={setWaybillShipment}
      />

      <WaybillModal
        shipment={waybillShipment}
        onClose={() => setWaybillShipment(null)}
      />

      <Toast
        toast={toast}
        onDismiss={() => setToast(null)}
        onUndo={handleUndoDelete}
      />
    </div>
  );
}
