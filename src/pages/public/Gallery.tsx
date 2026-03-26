import React, { useState, useMemo } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { useGalleryStore } from '../../store/galleryStore';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const { school } = useSchoolStore();
  const { getImagesBySchoolId } = useGalleryStore();
  const images = getImagesBySchoolId(school?.id);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const categories = ['Semua', ...Array.from(new Set(images.map(img => img.category)))];

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'Semua') return images;
    return images.filter(img => img.category === selectedCategory);
  }, [selectedCategory, images]);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === lightboxImage);
      const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
      setLightboxImage(filteredImages[prevIndex].id);
    }
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === lightboxImage);
      const nextIndex = (currentIndex + 1) % filteredImages.length;
      setLightboxImage(filteredImages[nextIndex].id);
    }
  };

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Galeri Foto</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Momen-momen berharga dan fasilitas di lingkungan {school?.name}.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filter Section */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((filter) => (
            <button 
              key={filter}
              onClick={() => setSelectedCategory(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === filter 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img) => (
            <div 
              key={img.id} 
              className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-sm bg-white cursor-pointer"
              onClick={() => setLightboxImage(img.id)}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-accent text-xs font-bold uppercase tracking-wider mb-1 block">{img.category}</span>
                  <h3 className="text-white font-medium text-lg flex items-center justify-between">
                    {img.title}
                    <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </button>
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          
          <button 
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={handlePrevImage}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <button 
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={handleNextImage}
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div 
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={images.find(img => img.id === lightboxImage)?.url} 
              alt={images.find(img => img.id === lightboxImage)?.title}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">
                {images.find(img => img.id === lightboxImage)?.title}
              </h3>
              <span className="inline-block px-3 py-1 bg-primary/20 text-primary-light rounded-full text-sm font-medium border border-primary/30">
                {images.find(img => img.id === lightboxImage)?.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
