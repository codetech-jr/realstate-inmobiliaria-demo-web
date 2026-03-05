'use client';

import { Building2 } from 'lucide-react';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500 shadow-md flex-shrink-0">
                    <Building2 className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                <div className="flex flex-col leading-tight">
                    <span className="text-base font-bold text-gray-900 tracking-tight">
                        Inmobiliaria Valles del Tuy
                    </span>
                    <span className="text-xs text-emerald-600 font-medium">
                        Charallave · Venezuela
                    </span>
                </div>
            </div>
        </header>
    );
}
