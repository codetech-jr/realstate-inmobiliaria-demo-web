import { Building2, Mail, MapPin, Phone, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-primary text-brand-surface pt-16 pb-8 border-t border-brand-primary mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand Col */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-accent shadow-md">
                                <Building2 className="w-4 h-4 text-white" strokeWidth={2} />
                            </div>
                            <span className="font-montserrat text-lg font-bold text-white tracking-tight">
                                Real Estate <span className="text-brand-accent font-light">B&D</span>
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-sm md:pr-6">
                            Expertos en la venta y alquiler de inmuebles residenciales y comerciales en Charallave, Cúa y Ocumare.
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
                            <a href="#" className="p-2 bg-gray-900 hover:bg-brand-accent hover:text-white rounded-full transition-colors text-gray-400">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2 bg-gray-900 hover:bg-brand-accent hover:text-white rounded-full transition-colors text-gray-400">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2 bg-gray-900 hover:bg-brand-accent hover:text-white rounded-full transition-colors text-gray-400">
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h4 className="text-white font-bold mb-5 tracking-wide uppercase text-sm">Explorar</h4>
                        <ul className="flex flex-col items-center md:items-start gap-3">
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Propiedades en Venta</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Propiedades en Alquiler</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Nueva Esparta / Margarita</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Tasación Gratuita</a></li>
                        </ul>
                    </div>

                    {/* Legal / Services */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h4 className="text-white font-bold mb-5 tracking-wide uppercase text-sm">Servicios Legales</h4>
                        <ul className="flex flex-col items-center md:items-start gap-3">
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Asesoría Inmobiliaria</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Redacción de Documentos</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Registro Público</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">Solvencias Municipales</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h4 className="text-white font-bold mb-5 tracking-wide uppercase text-sm">Contacto</h4>
                        <ul className="flex flex-col items-center md:items-start gap-4">
                            <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                                <MapPin className="w-5 h-5 text-brand-accent flex-shrink-0" />
                                <span className="text-sm text-gray-400 max-w-[250px] md:max-w-none">Av. Bolívar, Centro Empresarial Tuy, Piso 2. Charallave</span>
                            </li>
                            <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                                <Phone className="w-5 h-5 text-brand-accent flex-shrink-0" />
                                <span className="text-sm text-gray-400">+58 412 000 0000</span>
                            </li>
                            <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                                <Mail className="w-5 h-5 text-brand-accent flex-shrink-0" />
                                <span className="text-sm text-gray-400">ventas@vallesdeltuy.realestate</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                    <p className="text-xs text-gray-600">
                        © {new Date().getFullYear()} Inmobiliaria Valles del Tuy. Todos los derechos reservados.
                    </p>
                    <div className="flex flex-col md:flex-row gap-3 md:gap-4 text-xs text-gray-600 items-center">
                        <a href="#" className="hover:text-brand-accent">Términos y Condiciones</a>
                        <span className="hidden md:inline text-gray-800">•</span>
                        <a href="#" className="hover:text-brand-accent">Política de Privacidad</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
