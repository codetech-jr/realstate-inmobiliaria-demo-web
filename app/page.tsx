'use client';

import { useState, useMemo } from 'react';
import { mockProperties, ZONES } from '@/data/mockProperties';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FilterModule, { Filters } from '@/components/FilterModule';
import PropertyCard from '@/components/PropertyCard';
import EmptyState from '@/components/EmptyState';
import CaptacionBanner from '@/components/CaptacionBanner';
import GestionIntegral from '@/components/GestionIntegral';
import LeadMagnet from '@/components/LeadMagnet';
import Footer from '@/components/Footer';

const DEFAULT_ZONE = ZONES[0]; // 'Todas las Zonas'

const initialFilters: Filters = {
  operation: 'Todos',
  zone: DEFAULT_ZONE,
  maxPrice: 40000,
};

export default function Page() {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const filtered = useMemo(() => {
    return mockProperties.filter((p) => {
      const matchOperation =
        filters.operation === 'Todos' || p.operationType === filters.operation;
      const matchZone =
        filters.zone === DEFAULT_ZONE || p.zone === filters.zone;
      const matchPrice = p.price <= filters.maxPrice;
      return matchOperation && matchZone && matchPrice;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <Hero />

      <main className="max-w-6xl mx-auto px-4 pt-12 pb-16 w-full flex-grow">
        <div id="filtros" className="scroll-mt-28" />

        {/* ── LISTING SECTION ─────────────────────────────── */}
        {/* Filters */}
        <FilterModule filters={filters} onFilterChange={setFilters} />

        {/* Results count */}
        {filtered.length > 0 && (
          <p className="text-xs text-gray-500 font-medium mb-4">
            {filtered.length}{' '}
            {filtered.length === 1 ? 'propiedad encontrada' : 'propiedades encontradas'}
          </p>
        )}

        {/* Property Grid / Empty state */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}

        {/* ── CAPTACIÓN BANNER ────────────────────────────── */}
        <CaptacionBanner />

        {/* ── GESTIÓN INTEGRAL ────────────────────────────── */}
        <GestionIntegral />

        {/* ── LEAD MAGNET VIP ─────────────────────────────── */}
        <LeadMagnet />

      </main>

      <Footer />
    </div>
  );
}
