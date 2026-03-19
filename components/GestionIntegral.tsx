import { Scale, Camera, Handshake } from 'lucide-react';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    iconBg: string;
}

function ServiceCard({ icon, title, description, iconBg }: ServiceCardProps) {
    return (
        <div className="flex flex-col items-center text-center p-6 md:p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center mb-5 ${iconBg}`}>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand-accent" />
                {icon}
            </div>
            <h3 className="font-montserrat text-base md:text-lg font-bold text-brand-primary mb-3 leading-snug">
                {title}
            </h3>
            <p className="font-inter text-sm text-gray-500 leading-relaxed">
                {description}
            </p>
        </div>
    );
}

const SERVICES = [
    {
        icon: <Scale className="w-8 h-8 text-brand-primary" strokeWidth={1.5} />,
        iconBg: 'bg-brand-surface border border-gray-100',
        title: 'Revisión Jurídica Previa',
        description:
            'Verificamos solvencias, fichas catastrales y títulos de propiedad para que no caigas en estafas ni cierres un negocio con vicios ocultos.',
    },
    {
        icon: <Camera className="w-8 h-8 text-brand-primary" strokeWidth={1.5} />,
        iconBg: 'bg-brand-surface border border-gray-100',
        title: 'Marketing de Alto Nivel',
        description:
            'Tu inmueble se muestra con fotos HD y recorridos virtuales en nuestras redes sociales para atraer compradores calificados con mejores ofertas.',
    },
    {
        icon: <Handshake className="w-8 h-8 text-brand-primary" strokeWidth={1.5} />,
        iconBg: 'bg-brand-surface border border-gray-100',
        title: 'Acompañamiento Total',
        description:
            'Te guiamos desde la reserva inicial hasta la firma final ante el Registro Público. Sin sorpresas, sin gastos ocultos.',
    },
];

export default function GestionIntegral() {
    return (
        <section className="w-full bg-[#F9FAFB] rounded-2xl px-6 py-12 md:py-16 my-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <span className="inline-block font-montserrat text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/20 px-4 py-1.5 rounded-full mb-4">
                        Nuestros Servicios
                    </span>
                    <h2 className="font-montserrat text-2xl md:text-3xl lg:text-4xl font-extrabold text-brand-primary tracking-tight leading-tight max-w-2xl mx-auto">
                        Más que vendedores,{' '}
                        <span className="text-brand-accent relative inline-block">
                            somos tus asesores legales
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-accent opacity-30 mt-1"></div>
                        </span>
                    </h2>
                    <p className="mt-4 text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                        Cada transacción inmobiliaria es un proceso que merece cuidado y
                        experiencia. Nosotros ponemos ambas.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {SERVICES.map((s) => (
                        <ServiceCard key={s.title} {...s} />
                    ))}
                </div>
            </div>
        </section>
    );
}
