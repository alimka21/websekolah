import React, { useState, useEffect } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { X } from 'lucide-react';

export default function Popup() {
  const { school } = useSchoolStore();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Only show popup if it's active and has an image
    if (school?.popup_settings?.is_active && school?.popup_settings?.image_url) {
      // Check if user has already seen it in this session
      const hasSeenPopup = sessionStorage.getItem(`popup_seen_${school.id}`);
      if (!hasSeenPopup) {
        // Add a small delay so it doesn't pop up immediately on load
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [school]);

  const handleClose = () => {
    setIsOpen(false);
    if (school) {
      sessionStorage.setItem(`popup_seen_${school.id}`, 'true');
    }
  };

  if (!isOpen || !school?.popup_settings?.is_active || !school?.popup_settings?.image_url) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300"
      >
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="w-full h-auto">
          <img 
            src={school.popup_settings.image_url as string} 
            alt="Pengumuman" 
            className="w-full h-auto object-cover max-h-[70vh]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        {school.popup_settings.button_text && (
          <div className="p-4 bg-white border-t border-slate-100 flex justify-center">
            <a 
              href={(school.popup_settings.button_link as string) || '#'} 
              className="px-6 py-2.5 bg-primary text-white font-medium rounded-xl hover:bg-blue-600 transition-colors shadow-sm w-full text-center"
              onClick={handleClose}
            >
              {school.popup_settings.button_text as string}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
