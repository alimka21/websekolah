import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useSchoolStore } from '../../store/schoolStore';
import { useNavbarStore } from '../../store/navbarStore';
import { Menu, X, Facebook, Instagram, Phone, Mail, GraduationCap, MapPin, ChevronDown, Youtube, MessageCircle } from 'lucide-react';
// Note: Tiktok icon might not be in all lucide versions, using Music2 as fallback if needed, 
// but let's try to import it.
import { Music2 as TiktokIcon } from 'lucide-react'; 
import Popup from '../public/Popup';

export default function PublicLayout() {
  const { school } = useSchoolStore();
  const { navItems } = useNavbarStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  const visibleNavItems = navItems.filter(item => isHome ? item.showOnHome : true);

  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden bg-background-light text-text-main font-display antialiased selection:bg-primary/20">
      <Popup />
      
      {/* Top Header Section */}
      <div className="bg-white py-6 px-4 sm:px-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & School Name */}
          <Link to="/" className="flex items-center gap-5 group">
            <div className="size-16 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              {school?.logo_url ? (
                <img src={school.logo_url} alt={school.name} className="h-12 w-12 object-contain" referrerPolicy="no-referrer" />
              ) : (
                <GraduationCap className="w-10 h-10" />
              )}
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black text-primary leading-none tracking-tight">
                {school?.name || 'Sekolah Kami'}
              </h1>
              <p className="text-slate-500 text-[10px] md:text-xs font-light italic mt-1 tracking-[0.2em] uppercase">
                {school?.tagline || 'Membentuk Generasi Unggul'}
              </p>
            </div>
          </Link>

          {/* Contact Info & Socials */}
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-8 md:gap-12">
            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white shadow-md">
                <Phone className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Telepon</span>
                <span className="text-slate-900 font-black text-sm md:text-base">{school?.phone || '02112345678'}</span>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white shadow-md">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Alamat Email</span>
                <span className="text-slate-900 font-black text-sm md:text-base">{school?.email || 'admin@namasekolah.sch.id'}</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              {school?.social_links?.whatsapp && (
                <a href={school.social_links.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
              {school?.social_links?.facebook && (
                <a href={school.social_links.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {school?.social_links?.instagram && (
                <a href={school.social_links.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {school?.social_links?.youtube && (
                <a href={school.social_links.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Youtube className="w-5 h-5" />
                </a>
              )}
              {school?.social_links?.tiktok && (
                <a href={school.social_links.tiktok} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <TiktokIcon className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Desktop Nav - Left Aligned */}
            <nav className="hidden lg:flex items-center gap-8">
              {visibleNavItems.map((link) => (
                <div 
                  key={link.id} 
                  className="relative group py-2"
                  onMouseEnter={() => setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className="text-slate-700 font-bold hover:text-primary transition-colors flex items-center gap-1 uppercase text-sm tracking-wide"
                  >
                    {link.name}
                    {link.subItems && link.subItems.length > 0 && <ChevronDown className="w-4 h-4" />}
                  </Link>
                  
                  {link.subItems && link.subItems.length > 0 && openDropdown === link.id && (
                    <div className="absolute top-full left-0 pt-2 w-48 z-50">
                      <div className="bg-white rounded-xl shadow-2xl border border-slate-100 py-2 overflow-hidden">
                        {link.subItems.filter(sub => isHome ? sub.showOnHome : true).map(subItem => (
                          <Link
                            key={subItem.id}
                            to={subItem.path}
                            className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-primary hover:text-white transition-colors"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link 
                to="/admin/login" 
                className="flex items-center justify-center px-6 py-2.5 rounded-full bg-slate-100 text-slate-900 text-sm font-bold hover:bg-slate-200 transition-all active:scale-95 whitespace-nowrap"
              >
                Masuk
              </Link>
              {school?.psb_button?.is_active !== false && (
                <Link 
                  to={school?.psb_button?.link || "/#kontak"} 
                  className="flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-white text-sm font-black hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95 whitespace-nowrap"
                >
                  {school?.psb_button?.text || 'PSB 2025'}
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-500 hover:text-slate-900 focus:outline-none p-2"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-surface-light border-b border-slate-200">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {visibleNavItems.map((link) => (
                <div key={link.id}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50"
                  >
                    {link.name}
                  </Link>
                  {link.subItems && link.subItems.length > 0 && (
                    <div className="pl-6 space-y-1 mt-1">
                      {link.subItems.filter(sub => isHome ? sub.showOnHome : true).map(subItem => (
                        <Link
                          key={subItem.id}
                          to={subItem.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-50"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
                <Link to="/admin/login" className="w-full flex items-center justify-center px-4 py-3 rounded-xl bg-slate-100 text-slate-900 text-sm font-bold hover:bg-slate-200 transition-colors">
                  Portal Login
                </Link>
                {school?.psb_button?.is_active !== false && (
                  <Link 
                    to={school?.psb_button?.link || "/#kontak"} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center px-5 py-3 rounded-xl bg-primary text-white text-sm font-black hover:bg-primary/90 transition-colors"
                  >
                    {school?.psb_button?.text || 'PSB 2025'}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-surface-light border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary">
                <GraduationCap className="w-8 h-8" />
                <span className="text-xl font-bold text-slate-900">{school?.name || 'Sekolah Kami'}</span>
              </div>
              <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                {school?.footer_description || 'Memberdayakan siswa untuk mencapai potensi penuh mereka melalui keunggulan akademik, ekspresi kreatif, dan pengembangan karakter.'}
              </p>
              <div className="flex gap-4 mt-2">
                {school?.social_links?.facebook && (
                  <a className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all" href={school.social_links.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {school?.social_links?.instagram && (
                  <a className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all" href={school.social_links.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {school?.social_links?.whatsapp && (
                  <a className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all" href={school.social_links.whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5" />
                  </a>
                )}
                {school?.social_links?.youtube && (
                  <a className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all" href={school.social_links.youtube} target="_blank" rel="noopener noreferrer">
                    <Youtube className="w-5 h-5" />
                  </a>
                )}
                {school?.social_links?.tiktok && (
                  <a className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all" href={school.social_links.tiktok} target="_blank" rel="noopener noreferrer">
                    <TiktokIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
            <div className="lg:pl-8">
              <h4 className="font-bold text-slate-900 mb-4 text-lg">Tautan Cepat</h4>
              <ul className="flex flex-col gap-2">
                {school?.footer_links && school.footer_links.length > 0 ? (
                  school.footer_links.map((link, idx) => (
                    <li key={idx}>
                      {link.url.startsWith('http') ? (
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors text-sm">
                          {link.label}
                        </a>
                      ) : (
                        <Link className="text-text-muted hover:text-primary transition-colors text-sm" to={link.url}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))
                ) : (
                  <>
                    <li><Link className="text-text-muted hover:text-primary transition-colors text-sm" to="/profile">Tentang Kami</Link></li>
                    <li><Link className="text-text-muted hover:text-primary transition-colors text-sm" to="/contact">Pendaftaran</Link></li>
                    <li><Link className="text-text-muted hover:text-primary transition-colors text-sm" to="/announcements">Kalender Akademik</Link></li>
                    <li><Link className="text-text-muted hover:text-primary transition-colors text-sm" to="/teachers">Direktori Guru</Link></li>
                    <li><Link className="text-text-muted hover:text-primary transition-colors text-sm" to="/contact">Hubungi Kami</Link></li>
                  </>
                )}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4 text-lg">Hubungi Kami</h4>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3 text-text-muted text-sm">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>{school?.address || 'Jl. Pendidikan No. 123, Kota Pelajar, 40123'}</span>
                </li>
                <li className="flex items-center gap-3 text-text-muted text-sm">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{school?.phone || '+62 812 3456 7890'}</span>
                </li>
                <li className="flex items-center gap-3 text-text-muted text-sm">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{school?.email || 'info@sekolah.edu'}</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
            <p>&copy; {new Date().getFullYear()} {school?.name || 'Sekolah Kami'}. Hak Cipta Dilindungi.</p>
            <div className="flex gap-6">
              <span className="text-text-muted cursor-default">Kebijakan Privasi</span>
              <span className="text-text-muted cursor-default">Syarat & Ketentuan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
