'use client';

import { Building2, Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

const WHATSAPP_PHONE = '584120000000';
const CONTACT_MSG = encodeURIComponent('Hola, quisiera más información sobre sus servicios inmobiliarios.');
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${CONTACT_MSG}`;

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo Section */}
                    <div className="flex items-center gap-3 cursor-pointer">
                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-500 shadow-md shadow-emerald-200 flex-shrink-0">
                            <Building2 className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                        <div className="flex flex-col leading-tight">
                            <span className="text-lg font-extrabold text-gray-900 tracking-tight">
                                Inmobiliaria Valles del Tuy
                            </span>
                            <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider">
                                Real Estate
                            </span>
                        </div>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">Propiedades</a>
                        <a href="#" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">Servicios</a>
                        <a href="#" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">Nosotros</a>

                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-emerald-200 transition-all duration-200"
                        >
                            <Phone className="w-4 h-4" />
                            Contáctanos
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 -mr-2 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Content */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white absolute w-full shadow-lg">
                    <div className="px-4 pt-2 pb-6 flex flex-col gap-2">
                        <a href="#" className="block px-3 py-3 rounded-xl text-base font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-600">
                            Propiedades
                        </a>
                        <a href="#" className="block px-3 py-3 rounded-xl text-base font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-600">
                            Servicios
                        </a>
                        <a href="#" className="block px-3 py-3 rounded-xl text-base font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-600">
                            Nosotros
                        </a>
                        <div className="pt-2">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full bg-emerald-500 text-white text-base font-bold px-5 py-3.5 rounded-xl shadow-md"
                            >
                                <Phone className="w-5 h-5" />
                                Contáctanos por WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
