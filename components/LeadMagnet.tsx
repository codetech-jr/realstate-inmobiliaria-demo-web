import { Bell, MessageCircle, Zap } from 'lucide-react';

const WHATSAPP_PHONE = '584120000000';
const VIP_MSG = encodeURIComponent(
    '¡Hola! Quiero unirme al Grupo VIP de Oportunidades de Inmobiliaria Valles del Tuy para recibir propiedades exclusivas antes que nadie. 🔔'
);
const VIP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${VIP_MSG}`;

export default function LeadMagnet() {
    return (
        <section className="my-8 md:my-12">
            <div
                className="relative overflow-hidden rounded-2xl p-8 md:p-12 text-center"
                style={{
                    background:
                        'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 40%, #a7f3d0 100%)',
                    boxShadow: '0 0 0 1px #6ee7b7, 0 8px 32px rgba(16,185,129,0.15)',
                }}
            >
                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-teal-300/20 rounded-full blur-2xl pointer-events-none translate-y-1/2 -translate-x-1/4" />

                <div className="relative z-10">
                    {/* Bell icon */}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-md mb-5 mx-auto">
                        <Bell className="w-8 h-8 text-emerald-500" strokeWidth={1.5} />
                    </div>

                    {/* Urgency badge */}
                    <div className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-5 uppercase tracking-wide">
                        <Zap className="w-3 h-3" />
                        Oportunidades Exclusivas
                    </div>

                    {/* Headline */}
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight mb-3 max-w-xl mx-auto">
                        ¡Las mejores ofertas{' '}
                        <span className="text-emerald-600">no llegan a la web!</span>
                    </h2>

                    {/* Copy */}
                    <p className="text-gray-600 text-sm md:text-base max-w-lg mx-auto leading-relaxed mb-8">
                        Las propiedades en precio de oportunidad se venden en{' '}
                        <strong className="text-gray-800">48 horas</strong>. Únete a
                        nuestro{' '}
                        <strong className="text-emerald-700">Canal VIP de Inversiones</strong>{' '}
                        y recíbelas primero en tu celular, antes que nadie.
                    </p>

                    {/* CTA */}
                    <a
                        href={VIP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-emerald-300/50 text-sm md:text-base transition-all duration-200 group"
                    >
                        <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        Unirme al Grupo VIP de Oportunidades
                    </a>

                    <p className="mt-4 text-emerald-700/60 text-xs font-medium">
                        Gratis · Sin spam · Solo propiedades verificadas
                    </p>
                </div>
            </div>
        </section>
    );
}
