import Image from 'next/image';
import { MessageCircle, TrendingUp } from 'lucide-react';

const WHATSAPP_PHONE = '584120000000';
const TASACION_MSG = encodeURIComponent(
    'Hola, deseo una tasación gratuita de mi propiedad en Charallave / Valles del Tuy. ¿Pueden ayudarme?'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${TASACION_MSG}`;

export default function CaptacionBanner() {
    return (
        <section className="relative w-full overflow-hidden rounded-2xl my-8 md:my-12 min-h-[420px] flex items-center">
            {/* Background photo */}
            <Image
                src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1400&h=800&fit=crop"
                alt="Interior moderno de una propiedad"
                fill
                className="object-cover scale-105"
                sizes="100vw"
                priority
            />

            {/* Dark green overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/95 via-brand-primary/85 to-brand-primary/90" />

            {/* Decorative blurred circles */}
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-white/10 rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-14 md:py-20 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-brand-surface text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Para Propietarios
                </div>

                {/* Headline */}
                <h2 className="font-montserrat text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mb-5 max-w-3xl mx-auto">
                    ¿Deseas vender tu propiedad en{' '}
                    <span className="text-brand-accent">Charallave</span> o{' '}
                    <span className="text-brand-accent">Cúa</span>?
                </h2>

                {/* Subtitle */}
                <p className="font-inter text-gray-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
                    No arriesgues tu patrimonio. Nos encargamos de la{' '}
                    <strong className="text-white">fotografía profesional</strong>,
                    promoción en redes y filtro de clientes reales.{' '}
                    <strong className="text-white">Vende al precio justo.</strong>
                </p>

                {/* CTA */}
                <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-white hover:bg-brand-surface active:scale-95 text-brand-primary font-bold px-8 py-4 rounded-2xl shadow-xl shadow-black/20 text-base transition-all duration-200 group"
                >
                    <MessageCircle className="w-5 h-5 text-brand-accent group-hover:scale-110 transition-transform" />
                    Tasación Gratuita por WhatsApp
                    <span className="text-brand-accent font-black">→</span>
                </a>

                <p className="mt-4 text-gray-400 text-xs">
                    Sin compromiso · Respuesta en menos de 24h
                </p>
            </div>
        </section>
    );
}
