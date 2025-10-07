import { useState } from 'react';
import { Bed, Bath, Square } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PropertyToggle } from './PropertyToggle';
import { PropertyModal } from './PropertyModal';

const recentSalesProperties = [
  {
    id: 1,
    images: [
      "https://images.unsplash.com/photo-1706808849827-7366c098b317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBraXRjaGVufGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    price: "$4,250,000",
    address: "1247 Beverly Hills Dr",
    beds: 5,
    baths: 4,
    sqft: "4,200"
  },
  {
    id: 2,
    images: [
      "https://images.unsplash.com/photo-1758448756350-3d0eec02ba37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjBhcGFydG1lbnR8ZW58MXx8fHwxNzU5Mzg1OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tfGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    price: "$3,875,000",
    address: "889 Sunset Blvd Penthouse",
    beds: 3,
    baths: 3,
    sqft: "2,800"
  },
  {
    id: 3,
    images: [
      "https://images.unsplash.com/photo-1757264119016-7e6b568b810d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBsdXh1cnklMjB2aWxsYXxlbnwxfHx8fDE3NTkzOTkzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwb29sfGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnYXJkZW58ZW58MXx8fHwxNzU5NDY5NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    price: "$6,950,000",
    address: "2156 Mulholland Estate",
    beds: 6,
    baths: 5,
    sqft: "5,900"
  }
];

const featuredProperty = {
  id: 4,
  images: [
    "https://images.unsplash.com/photo-1757264119016-7e6b568b810d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBsdXh1cnklMjB2aWxsYXxlbnwxfHx8fDE3NTkzOTkzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBraXRjaGVufGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYXN0ZXIlMjBiZWRyb29tfGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwb29sfGVufDF8fHx8MTc1OTQ2OTc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1721322800607-8c38375eef04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRlcnxlbnwxfHx8fDE3NTk0Njk3NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
  ],
  price: "$8,750,000",
  address: "1892 Rodeo Drive Estate",
  beds: 7,
  baths: 8,
  sqft: "8,500",
  description: "Luxury estate with panoramic city views"
};

export function RecentSales() {
  const [activeTab, setActiveTab] = useState<'recent' | 'featured'>('recent');
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePropertyClick = (property: any) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProperty(null);
  };

  const currentProperties = activeTab === 'recent' ? recentSalesProperties : [featuredProperty];

  return (
    <section className="px-6 py-12 relative">
      <h2 className="text-3xl font-semibold text-center mb-8 bg-gradient-to-r from-[#d4af37] via-[#f7e98e] to-[#d4af37] bg-clip-text text-transparent">
        Properties
      </h2>

      <PropertyToggle activeTab={activeTab} onTabChange={setActiveTab} />

      <div className={`grid gap-6 max-w-6xl mx-auto ${
        activeTab === 'featured' ? 'grid-cols-1 max-w-md' : 'grid-cols-1 md:grid-cols-3'
      }`}>
        {currentProperties.map((property) => (
          <div
            key={property.id}
            onClick={() => handlePropertyClick(property)}
            className="relative bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden border border-[#d4af37]/30 hover:border-[#d4af37]/60 hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
          >
            {/* Status Ribbon */}
            <div className={`absolute top-4 left-4 px-3 py-1 rounded text-xs font-bold uppercase tracking-wide z-10 shadow-lg ${
              activeTab === 'recent' 
                ? 'bg-gradient-to-r from-[#d4af37] to-[#f7e98e] text-black' 
                : 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-white'
            }`}>
              {activeTab === 'recent' ? 'SOLD' : 'AVAILABLE'}
            </div>

            {/* Photo Count Indicator */}
            {property.images.length > 1 && (
              <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-xs z-10">
                📷 {property.images.length}
              </div>
            )}

            {/* Property Image */}
            <div className="aspect-[4/3] overflow-hidden relative">
              <ImageWithFallback
                src={property.images[0]}
                alt={property.address}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Swipe Indicators */}
              {property.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
                  {property.images.slice(0, 5).map((_, index) => (
                    <div
                      key={index}
                      className="w-1.5 h-1.5 rounded-full bg-white/60"
                    />
                  ))}
                  {property.images.length > 5 && (
                    <span className="text-white/80 text-xs ml-1">+{property.images.length - 5}</span>
                  )}
                </div>
              )}
            </div>

            {/* Property Details */}
            <div className="p-6">
              <div className="text-2xl font-bold text-[#d4af37] mb-2">
                {property.price}
              </div>
              <div className="text-white/90 mb-4">
                {property.address}
              </div>
              <div className="flex items-center gap-4 text-white/70 text-sm">
                <div className="flex items-center gap-1">
                  <Bed className="w-4 h-4" />
                  <span>{property.beds}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Bath className="w-4 h-4" />
                  <span>{property.baths}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Square className="w-4 h-4" />
                  <span>{property.sqft} sq ft</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Property Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      )}
    </section>
  );
}