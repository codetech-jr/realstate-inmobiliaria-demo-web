'use client';

import Image from 'next/image';
import { Bed, Bath, MessageCircle, MapPin, Tag } from 'lucide-react';
import { Property } from '@/types';

interface PropertyCardProps {
    property: Property;
}

const WHATSAPP_PHONE = '584120000000';

function formatPrice(price: number): string {
    return price.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

function buildWhatsAppLink(property: Property): string {
    const message = `Hola, me interesa el ${property.operationType} en ${property.zone}, Ref: ${property.id}. El precio publicado es ${formatPrice(property.price)}. Tengo mi presupuesto y recaudos listos. 🏠`;
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

const FEATURE_LIMIT = 3;

export default function PropertyCard({ property }: PropertyCardProps) {
    const whatsappUrl = buildWhatsAppLink(property);
    const displayFeatures = property.features.slice(0, FEATURE_LIMIT);

    return (
        <article className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
            {/* Image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                    src={property.imageUrl}
                    alt={property.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Overlay badges */}
                <div className="absolute top-0 left-0 right-0 flex justify-between items-start p-3">
                    <span
                        className={`text-xs font-bold px-3 py-1 rounded-full shadow ${property.operationType === 'Venta'
                                ? 'bg-blue-500 text-white'
                                : 'bg-amber-400 text-amber-900'
                            }`}
                    >
                        {property.operationType}
                    </span>
                    <span className="text-xs font-semibold bg-black/50 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
                        Ref: {property.id}
                    </span>
                </div>
                {/* Price badge */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-6">
                    <span className="text-xl font-extrabold text-white drop-shadow">
                        {formatPrice(property.price)}
                        <span className="text-sm font-medium opacity-80 ml-1">USD</span>
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1 gap-3">
                {/* Title & Zone */}
                <div>
                    <h3 className="text-base font-bold text-gray-900 leading-snug mb-1">
                        {property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-gray-500">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span className="text-xs font-medium">{property.zone}, Charallave</span>
                    </div>
                </div>

                {/* Beds & Baths */}
                {(property.beds > 0 || property.baths > 0) && (
                    <div className="flex items-center gap-4 text-gray-600">
                        {property.beds > 0 && (
                            <div className="flex items-center gap-1.5">
                                <Bed className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-semibold text-gray-700">{property.beds}</span>
                                <span className="text-xs text-gray-400">hab.</span>
                            </div>
                        )}
                        {property.baths > 0 && (
                            <div className="flex items-center gap-1.5">
                                <Bath className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-semibold text-gray-700">{property.baths}</span>
                                <span className="text-xs text-gray-400">baños</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Features */}
                <div className="flex flex-wrap gap-1.5">
                    {displayFeatures.map((feature) => (
                        <span
                            key={feature}
                            className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full"
                        >
                            <Tag className="w-3 h-3" />
                            {feature}
                        </span>
                    ))}
                </div>

                {/* CTA Button */}
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2.5 w-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold py-3.5 rounded-xl shadow-md shadow-emerald-200 transition-all duration-200 text-sm tracking-wide"
                >
                    <MessageCircle className="w-5 h-5" />
                    Consultar por WhatsApp
                </a>
            </div>
        </article>
    );
}
