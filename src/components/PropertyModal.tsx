import { useState } from 'react';
import { X, Share2, ChevronLeft, ChevronRight, Play, Calendar, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Property {
  id: number;
  images: string[];
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: string;
  description?: string;
}

interface PropertyModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyModal({ property, isOpen, onClose }: PropertyModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleImageTap = () => {
    setShowControls(!showControls);
  };

  const handleImageDoubleTap = () => {
    setIsZoomed(!isZoomed);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.address,
          text: `Check out this property: ${property.price}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      {/* Modal Container - Mobile First */}
      <div className="h-full md:h-[95vh] md:mt-[2.5vh] md:mx-2 md:rounded-t-2xl bg-gradient-to-br from-[#0a0a0a] via-[#151515] to-[#1a1a1a] overflow-hidden flex flex-col">
        
        {/* Top Controls */}
        <div className={`absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/50 to-transparent p-4 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="flex justify-between items-center">
            <button
              onClick={onClose}
              className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={handleShare}
              className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="flex-1 relative overflow-hidden">
          <div 
            className="relative h-full group"
            onClick={handleImageTap}
            onDoubleClick={handleImageDoubleTap}
          >
            <ImageWithFallback
              src={property.images[currentImageIndex]}
              alt={`${property.address} - Image ${currentImageIndex + 1}`}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                isZoomed ? 'scale-150 cursor-grab' : 'cursor-pointer'
              }`}
            />

            {/* Navigation Arrows */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all ${
                    showControls ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all ${
                    showControls ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Image Counter */}
            {property.images.length > 1 && (
              <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm transition-opacity duration-300 ${
                showControls ? 'opacity-100' : 'opacity-0'
              }`}>
                {currentImageIndex + 1} / {property.images.length}
              </div>
            )}
          </div>

          {/* Swipe Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex 
                      ? 'bg-[#d4af37] scale-125' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Controls */}
        <div className={`bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="max-w-lg mx-auto">
            {/* Property Info */}
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-[#d4af37] mb-1">{property.price}</h3>
              <p className="text-white/90 mb-2">{property.address}</p>
              <div className="flex justify-center gap-4 text-white/70 text-sm">
                <span>{property.beds} beds</span>
                <span>{property.baths} baths</span>
                <span>{property.sqft} sq ft</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <button className="bg-gradient-to-r from-[#d4af37] to-[#f7e98e] text-black px-4 py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                <Play className="w-4 h-4" />
                Virtual Tour
              </button>
              <button className="bg-black/60 backdrop-blur-sm border border-[#d4af37]/30 text-white px-4 py-3 rounded-lg font-semibold hover:border-[#d4af37]/60 transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                <Calendar className="w-4 h-4" />
                Schedule
              </button>
              <button className="bg-black/60 backdrop-blur-sm border border-[#d4af37]/30 text-white px-4 py-3 rounded-lg font-semibold hover:border-[#d4af37]/60 transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                <MessageCircle className="w-4 h-4" />
                Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}