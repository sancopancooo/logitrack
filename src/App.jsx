import { useState, useMemo } from 'react';
import { Truck, Plus } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_SHIPMENTS } from './data/mockShipments';
import SummaryCards from './components/SummaryCards';
import FilterBar from './components/FilterBar';
import KanbanBoard from './components/KanbanBoard';
import ShipmentTable from './components/ShipmentTable';
import ShipmentModal from './components/ShipmentModal';

export default function App() {
  const [shipments, setShipments] = useLocalStorage('logitrack_shipments_v1', INITIAL_SHIPMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('kanban');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredShipments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return shipments.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.trackingCode.toLowerCase().includes(query) ||
        item.origin.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query) ||
        item.vehicle.toLowerCase().includes(query) ||
        item.driver.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [shipments, searchQuery, selectedCategory]);

  const handleAddShipment = (newShipment) => {
    setShipments((prev) => [newShipment, ...prev]);
  };

  const handleStatusChange = (id, newStatus) => {
    setShipments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const handleDeleteShipment = (id) => {
    setShipments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDemo = () => {
    setShipments(INITIAL_SHIPMENTS);
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">LogiTrack</h1>
              <p className="text-xs text-slate-500">Lojistik & Sevkiyat Takip Paneli</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          >
            <Plus className="h-4 w-4" />
            Yeni Sevkiyat
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards shipments={shipments} />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onResetDemo={handleResetDemo}
        />

        {viewMode === 'kanban' ? (
          <KanbanBoard
            shipments={filteredShipments}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteShipment}
          />
        ) : (
          <ShipmentTable
            shipments={filteredShipments}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteShipment}
          />
        )}
      </main>

      <ShipmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddShipment}
      />
    </div>
  );
}
