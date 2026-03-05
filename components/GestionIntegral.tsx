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
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 ${iconBg}`}>
                {icon}
            </div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 leading-snug">
                {title}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
                {description}
            </p>
        </div>
    );
}

const SERVICES = [
    {
        icon: <Scale className="w-8 h-8 text-emerald-600" strokeWidth={1.5} />,
        iconBg: 'bg-emerald-50',
        title: 'Revisión Jurídica Previa',
        description:
            'Verificamos solvencias, fichas catastrales y títulos de propiedad para que no caigas en estafas ni cierres un negocio con vicios ocultos.',
    },
    {
        icon: <Camera className="w-8 h-8 text-blue-500" strokeWidth={1.5} />,
        iconBg: 'bg-blue-50',
        title: 'Marketing de Alto Nivel',
        description:
            'Tu inmueble se muestra con fotos HD y recorridos virtuales en nuestras redes sociales para atraer compradores calificados con mejores ofertas.',
    },
    {
        icon: <Handshake className="w-8 h-8 text-amber-500" strokeWidth={1.5} />,
        iconBg: 'bg-amber-50',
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
                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-4">
                        Nuestros Servicios
                    </span>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight max-w-2xl mx-auto">
                        Más que vendedores,{' '}
                        <span className="text-emerald-500">somos tus asesores legales</span>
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
