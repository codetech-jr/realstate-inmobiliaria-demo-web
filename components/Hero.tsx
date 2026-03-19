import Image from 'next/image';
import { Search, ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <div className="relative w-full min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1631888415289-f54436f81d8f?w=1600&h=900&fit=crop"
                    alt="Lujosa casa en Valles del Tuy"
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/90 via-brand-primary/70 to-brand-primary/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-10">
                <div className="max-w-2xl flex flex-col items-center md:items-start text-center md:text-left mx-auto md:mx-0">
                    <div className="inline-flex items-center gap-2 bg-brand-surface/20 backdrop-blur-md border border-brand-surface/30 text-brand-surface text-xs font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
                        Expertos Inmobiliarios
                    </div>

                    <h1 className="font-montserrat text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
                        Encuentra el hogar de tus sueños con{' '}
                        <span className="text-brand-accent">Confianza</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
                        Casas, apartamentos y locales comerciales. Te acompañamos en cada paso con seguridad, transparencia y profesionalismo.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center md:justify-start">
                        <button
                            onClick={() => {
                                document.getElementById('filtros')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent/90 active:scale-95 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-brand-accent/30 transition-all duration-200 text-base"
                        >
                            <Search className="w-5 h-5" />
                            Explorar Propiedades
                        </button>

                        <a
                            href="https://wa.me/584120000000?text=Hola,%20deseo%20vender%20mi%20inmueble."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:scale-95 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 text-base"
                        >
                            Quiero Vender
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-12 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-6 text-sm text-gray-400 font-medium w-full">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-accent" />
                            +500 Cierres Exitosos
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-accent" />
                            Asesoría Legal Incluida
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
