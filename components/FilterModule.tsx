'use client';

import { SlidersHorizontal } from 'lucide-react';
import { ZONES } from '@/data/mockProperties';

export type OperationFilter = 'Todos' | 'Venta' | 'Alquiler';

export interface Filters {
    operation: OperationFilter;
    zone: string;
    maxPrice: number;
}

interface FilterModuleProps {
    filters: Filters;
    onFilterChange: (filters: Filters) => void;
}

const OPERATION_OPTIONS: OperationFilter[] = ['Todos', 'Venta', 'Alquiler'];
const MAX_PRICE_LIMIT = 40000;

function formatPrice(value: number): string {
    if (value >= 1000) {
        return `$${(value / 1000).toFixed(0)}k`;
    }
    return `$${value.toLocaleString('es-VE')}`;
}

export default function FilterModule({ filters, onFilterChange }: FilterModuleProps) {
    const update = (partial: Partial<Filters>) =>
        onFilterChange({ ...filters, ...partial });

    const pricePercent = Math.round((filters.maxPrice / MAX_PRICE_LIMIT) * 100);

    return (
        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-6">
            {/* Header */}
            <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                    Filtrar Propiedades
                </h2>
            </div>

            {/* Operation Toggle */}
            <div className="mb-5">
                <label className="block text-xs font-medium text-gray-500 mb-2">
                    Tipo de Operación
                </label>
                <div className="flex gap-2">
                    {OPERATION_OPTIONS.map((op) => (
                        <button
                            key={op}
                            onClick={() => update({ operation: op })}
                            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-200 ${filters.operation === op
                                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95'
                                }`}
                        >
                            {op}
                        </button>
                    ))}
                </div>
            </div>

            {/* Zone Select */}
            <div className="mb-5">
                <label className="block text-xs font-medium text-gray-500 mb-2">
                    Zona / Urbanización
                </label>
                <select
                    value={filters.zone}
                    onChange={(e) => update({ zone: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all appearance-none cursor-pointer"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                >
                    {ZONES.map((z) => (
                        <option key={z} value={z}>
                            {z}
                        </option>
                    ))}
                </select>
            </div>

            {/* Price Range */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <label className="block text-xs font-medium text-gray-500">
                        Presupuesto Máximo
                    </label>
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                        Máx: {formatPrice(filters.maxPrice)}
                    </span>
                </div>
                <div className="relative">
                    <input
                        type="range"
                        min={100}
                        max={MAX_PRICE_LIMIT}
                        step={100}
                        value={filters.maxPrice}
                        onChange={(e) => update({ maxPrice: Number(e.target.value) })}
                        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-emerald-500"
                        style={{
                            background: `linear-gradient(to right, #10b981 0%, #10b981 ${pricePercent}%, #e5e7eb ${pricePercent}%, #e5e7eb 100%)`,
                        }}
                    />
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1.5">
                    <span>$100</span>
                    <span>$40k</span>
                </div>
            </div>
        </section>
    );
}
