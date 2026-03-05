'use client';

import { SearchX } from 'lucide-react';

export default function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-5">
                <SearchX className="w-10 h-10 text-gray-300" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
                Sin resultados por ahora
            </h3>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                No encontramos propiedades con esos filtros. Intenta cambiar la zona, el tipo de operación o tu presupuesto máximo.
            </p>
        </div>
    );
}
