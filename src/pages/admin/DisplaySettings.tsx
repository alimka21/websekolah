import React, { useState, useEffect } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import ImageUpload from '../../components/ImageUpload';
import { Save, ToggleLeft, ToggleRight, LayoutTemplate, BarChart3, Image as ImageIcon } from 'lucide-react';
import { toast } from '../../utils/swal';

export default function DisplaySettings() {
  const { school, setSchool } = useSchoolStore();
  const [isSaving, setIsSaving] = useState(false);
  
  const [features, setFeatures] = useState({
    prestasi: true,
    galeri: true,
    guru: true,
    blog: true,
    agenda: true,
    testimoni: true,
    stats: true,
    cta: true,
    sambutan: true,
    ekstrakurikuler: true
  });

  const [popup, setPopup] = useState({
    is_active: false,
    image_url: '',
    button_text: 'Lihat Detail',
    button_link: '/'
  });

  const [hero, setHero] = useState({
    slides: [
      {
        title: 'Membentuk Masa Depan, Menginspirasi Keunggulan',
        subtitle: 'Selamat datang di sekolah kami, tempat di mana potensi setiap siswa dipupuk.',
        desc: 'Tradisi keunggulan dalam pendidikan, pembentukan karakter, dan pengabdian masyarakat.',
        image_url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
      },
      {
        title: 'Fasilitas Modern & Standar Global',
        subtitle: 'Lingkungan belajar yang inspiratif dengan teknologi terkini.',
        desc: 'Kami menyediakan laboratorium, perpustakaan, dan ruang kelas yang mendukung inovasi.',
        image_url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
      },
      {
        title: 'Prestasi Gemilang Tingkat Nasional',
        subtitle: 'Mendorong siswa untuk mencapai potensi maksimal mereka.',
        desc: 'Siswa kami secara konsisten meraih penghargaan di bidang akademik, seni, dan olahraga.',
        image_url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
      }
    ],
    title: 'Membentuk Masa Depan, Menginspirasi Keunggulan',
    subtitle: 'Selamat datang di sekolah kami, tempat di mana potensi setiap siswa dipupuk untuk mencapai prestasi gemilang.',
    image_url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    button1_text: 'Jelajahi Kampus',
    button1_link: '/tentang',
    button2_text: 'Tur Virtual',
    button2_link: '/fasilitas',
    badge_text: 'Sekolah Bertaraf Internasional'
  });

  const [cta, setCta] = useState({
    title: 'Siap Bergabung dengan Keluarga Kami?',
    subtitle: 'Penerimaan siswa baru dibuka untuk tahun ajaran mendatang. Ambil langkah pertama menuju masa depan cerah bagi anak Anda.',
    button1_text: 'Daftar Sekarang',
    button1_link: '/contact',
    button2_text: 'Hubungi Kami',
    button2_link: '/contact'
  });

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const [stats, setStats] = useState([
    { id: '1', label: 'Kelas Ditawarkan', value: '15+', icon: 'GraduationCap' },
    { id: '2', label: 'Fakultas & Staf', value: '45+', icon: 'Users' },
    { id: '3', label: 'Siswa Lulus', value: '1,200+', icon: 'UserCheck' },
    { id: '4', label: 'Penghargaan', value: '50+', icon: 'Trophy' },
  ]);

  const [sectionSettings, setSectionSettings] = useState({
    extracurricular: { title: 'Ekstrakurikuler', subtitle: 'Kegiatan Sekolah' },
    blog: { title: 'Pembaruan', subtitle: 'Terbaru dari Blog' },
    achievements: { title: 'Prestasi Kami', subtitle: 'Mengakui keunggulan di seluruh komunitas kami, dari penghargaan institusional hingga kemenangan individu.' },
    teachers: { title: 'Tim Kami', subtitle: 'Kenali Fakultas Kami yang Berdedikasi' },
    gallery: { title: 'Galeri Kami', subtitle: 'Momen Berharga di Sekolah' }
  });

  useEffect(() => {
    if (school) {
      if (school.features_enabled) {
        setFeatures(prev => ({ ...prev, ...school.features_enabled }));
      }
      if (school.popup_settings) {
        setPopup(prev => ({ ...prev, ...school.popup_settings }));
      }
      if (school.hero_settings) {
        setHero(prev => ({ ...prev, ...school.hero_settings }));
      }
      if (school.cta_settings) {
        setCta(prev => ({ ...prev, ...school.cta_settings }));
      }
      if (school.stats) {
        setStats(school.stats as { id: string; label: string; value: string; icon: string; }[]);
      }
      if (school.section_settings) {
        setSectionSettings(prev => ({ ...prev, ...school.section_settings }));
      }
    }
  }, [school]);

  const handleSave = async () => {
    setIsSaving(true);
    
    setTimeout(() => {
      if (school) {
        setSchool({
          ...school,
          features_enabled: features,
          popup_settings: popup,
          hero_settings: hero,
          cta_settings: cta,
          stats: stats,
          section_settings: sectionSettings
        });
      }
      setIsSaving(false);
      toast.fire({
        icon: 'success',
        title: 'Pengaturan Tampilan Berhasil Disimpan'
      });
    }, 800);
  };

  const toggleFeature = (key: keyof typeof features) => {
    setFeatures({ ...features, [key]: !features[key] });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pengaturan Tampilan</h1>
          <p className="text-slate-500 mt-1">Atur bagian mana saja yang tampil di website dan konfigurasi Pop-up.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Section Visibility */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-primary rounded-lg">
              <LayoutTemplate className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Visibilitas Bagian</h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-500 mb-6">Aktifkan atau nonaktifkan bagian tertentu di halaman utama website publik.</p>
            
            {[
              { key: 'sambutan', label: 'Sambutan & Profil' },
              { key: 'stats', label: 'Statistik Sekolah' },
              { key: 'guru', label: 'Direktori Guru' },
              { key: 'prestasi', label: 'Prestasi' },
              { key: 'ekstrakurikuler', label: 'Ekstrakurikuler' },
              { key: 'agenda', label: 'Agenda & Unduhan' },
              { key: 'blog', label: 'Blog & Berita' },
              { key: 'galeri', label: 'Galeri Foto' },
              { key: 'testimoni', label: 'Testimoni' },
              { key: 'cta', label: 'Bagian CTA (Kontak)' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                <span className="font-medium text-slate-700">{item.label}</span>
                <button 
                  onClick={() => toggleFeature(item.key as keyof typeof features)}
                  className={`transition-colors ${features[item.key as keyof typeof features] ? 'text-green-500' : 'text-slate-300'}`}
                >
                  {features[item.key as keyof typeof features] ? (
                    <ToggleRight className="w-10 h-10" />
                  ) : (
                    <ToggleLeft className="w-10 h-10" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Popup Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <ImageIcon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Pengaturan Pop-up</h2>
            </div>
            <button 
              onClick={() => setPopup({ ...popup, is_active: !popup.is_active })}
              className={`transition-colors ${popup.is_active ? 'text-green-500' : 'text-slate-300'}`}
            >
              {popup.is_active ? (
                <ToggleRight className="w-10 h-10" />
              ) : (
                <ToggleLeft className="w-10 h-10" />
              )}
            </button>
          </div>
          
          <div className={`p-6 space-y-5 ${!popup.is_active && 'opacity-50 pointer-events-none'}`}>
            <div>
              <ImageUpload 
                label="Gambar Pop-up"
                value={popup.image_url}
                onChange={(val) => setPopup({...popup, image_url: val})}
              />
              <p className="text-xs text-slate-500 mt-1">Gunakan rasio gambar potret (misal: 4:5) untuk hasil terbaik.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Teks Tombol Aksi</label>
              <input 
                type="text" 
                value={popup.button_text}
                onChange={(e) => setPopup({...popup, button_text: e.target.value})}
                placeholder="Misal: Daftar Sekarang"
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tautan Tombol Aksi</label>
              <input 
                type="text" 
                value={popup.button_link}
                onChange={(e) => setPopup({...popup, button_link: e.target.value})}
                placeholder="Misal: /contact atau https://wa.me/..."
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Hero Slider Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden md:col-span-2">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <LayoutTemplate className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Pengaturan Slider Utama</h2>
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
              {hero.slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSlideIndex === idx 
                      ? 'bg-primary text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Slide {idx + 1}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Teks Lencana (Badge)</label>
                <input 
                  type="text" 
                  value={hero.badge_text || ''}
                  onChange={(e) => setHero({...hero, badge_text: e.target.value})}
                  placeholder="Misal: Sekolah Bertaraf Internasional"
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Judul Utama (Title)</label>
                <input 
                  type="text" 
                  value={hero.slides[activeSlideIndex]?.title || ''}
                  onChange={(e) => {
                    const newSlides = [...hero.slides];
                    newSlides[activeSlideIndex].title = e.target.value;
                    setHero({...hero, slides: newSlides});
                  }}
                  placeholder="Misal: Membentuk Masa Depan..."
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Sub-judul (Subtitle)</label>
                <input 
                  type="text"
                  value={hero.slides[activeSlideIndex]?.subtitle || ''}
                  onChange={(e) => {
                    const newSlides = [...hero.slides];
                    newSlides[activeSlideIndex].subtitle = e.target.value;
                    setHero({...hero, slides: newSlides});
                  }}
                  placeholder="Misal: Standar Global"
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Singkat</label>
                <textarea 
                  value={hero.slides[activeSlideIndex]?.desc || ''}
                  onChange={(e) => {
                    const newSlides = [...hero.slides];
                    newSlides[activeSlideIndex].desc = e.target.value;
                    setHero({...hero, slides: newSlides});
                  }}
                  placeholder="Misal: Selamat datang di sekolah kami..."
                  rows={2}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <ImageUpload 
                  label="Gambar Latar Belakang Slide"
                  value={hero.slides[activeSlideIndex]?.image_url || ''}
                  onChange={(val) => {
                    const newSlides = [...hero.slides];
                    newSlides[activeSlideIndex].image_url = val;
                    setHero({...hero, slides: newSlides});
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-4">
                <h3 className="font-bold text-slate-800 text-sm">Tombol 1 (Utama)</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Teks Tombol</label>
                  <input 
                    type="text" 
                    value={hero.button1_text}
                    onChange={(e) => setHero({...hero, button1_text: e.target.value})}
                    placeholder="Misal: Jelajahi Kampus"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tautan URL</label>
                  <input 
                    type="text" 
                    value={hero.button1_link}
                    onChange={(e) => setHero({...hero, button1_link: e.target.value})}
                    placeholder="Misal: /tentang atau https://..."
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-4">
                <h3 className="font-bold text-slate-800 text-sm">Tombol 2 (Sekunder)</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Teks Tombol</label>
                  <input 
                    type="text" 
                    value={hero.button2_text}
                    onChange={(e) => setHero({...hero, button2_text: e.target.value})}
                    placeholder="Misal: Tur Virtual"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tautan URL</label>
                  <input 
                    type="text" 
                    value={hero.button2_link}
                    onChange={(e) => setHero({...hero, button2_link: e.target.value})}
                    placeholder="Misal: /fasilitas atau https://..."
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden md:col-span-2">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <ToggleRight className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Pengaturan Bagian Ajakan Aksi (CTA)</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Judul CTA</label>
                <input 
                  type="text" 
                  value={cta.title}
                  onChange={(e) => setCta({...cta, title: e.target.value})}
                  placeholder="Misal: Siap Bergabung dengan Keluarga Kami?"
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Sub-judul CTA</label>
                <textarea 
                  value={cta.subtitle}
                  onChange={(e) => setCta({...cta, subtitle: e.target.value})}
                  placeholder="Misal: Penerimaan siswa baru dibuka..."
                  rows={2}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-4">
                <h3 className="font-bold text-slate-800 text-sm">Tombol 1 (Utama)</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Teks Tombol</label>
                  <input 
                    type="text" 
                    value={cta.button1_text}
                    onChange={(e) => setCta({...cta, button1_text: e.target.value})}
                    placeholder="Misal: Daftar Sekarang"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tautan URL</label>
                  <input 
                    type="text" 
                    value={cta.button1_link}
                    onChange={(e) => setCta({...cta, button1_link: e.target.value})}
                    placeholder="Misal: /contact"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-4">
                <h3 className="font-bold text-slate-800 text-sm">Tombol 2 (Sekunder)</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Teks Tombol</label>
                  <input 
                    type="text" 
                    value={cta.button2_text}
                    onChange={(e) => setCta({...cta, button2_text: e.target.value})}
                    placeholder="Misal: Hubungi Kami"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tautan URL</label>
                  <input 
                    type="text" 
                    value={cta.button2_link}
                    onChange={(e) => setCta({...cta, button2_link: e.target.value})}
                    placeholder="Misal: /contact"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Text Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden md:col-span-2">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-primary rounded-lg">
              <LayoutTemplate className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Pengaturan Teks Bagian</h2>
          </div>
          <div className="p-6 space-y-8">
            <p className="text-sm text-slate-500">Sesuaikan judul dan sub-judul untuk setiap bagian di halaman utama.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(Object.keys(sectionSettings) as Array<keyof typeof sectionSettings>).map((key) => {
                const labels: Record<string, string> = {
                  extracurricular: 'Bagian Ekstrakurikuler',
                  blog: 'Bagian Blog/Berita',
                  achievements: 'Bagian Prestasi',
                  teachers: 'Bagian Tim/Guru',
                  gallery: 'Bagian Galeri'
                };
                return (
                <div key={key} className="space-y-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <h3 className="font-bold text-slate-800 border-b border-slate-200 pb-2">{labels[key] || key}</h3>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Judul (Title)</label>
                    <input 
                      type="text" 
                      value={sectionSettings[key].title}
                      onChange={(e) => setSectionSettings({
                        ...sectionSettings,
                        [key]: { ...sectionSettings[key], title: e.target.value }
                      })}
                      className="w-full p-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sub-judul (Subtitle)</label>
                    <textarea 
                      value={sectionSettings[key].subtitle}
                      onChange={(e) => setSectionSettings({
                        ...sectionSettings,
                        [key]: { ...sectionSettings[key], subtitle: e.target.value }
                      })}
                      rows={2}
                      className="w-full p-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              )})}
            </div>
          </div>
        </div>

        {/* Statistics Management */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden md:col-span-2">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Manajemen Statistik</h2>
          </div>
          <div className="p-6">
            <p className="text-sm text-slate-500 mb-6">Ubah angka dan teks statistik yang tampil di halaman utama.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={stat.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Label</label>
                    <input 
                      type="text" 
                      value={stat.label}
                      onChange={(e) => {
                        const newStats = [...stats];
                        newStats[index].label = e.target.value;
                        setStats(newStats);
                      }}
                      className="w-full p-2 text-sm border border-slate-300 rounded focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Angka/Nilai</label>
                    <input 
                      type="text" 
                      value={stat.value}
                      onChange={(e) => {
                        const newStats = [...stats];
                        newStats[index].value = e.target.value;
                        setStats(newStats);
                      }}
                      className="w-full p-2 text-sm border border-slate-300 rounded focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
