import React, { useState } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { Save, Palette, Share2, MessageCircle, Facebook, Instagram, Youtube, Music2, Link as LinkIcon, Plus, Trash2, Building2, Phone, FileText } from 'lucide-react';
import { toast } from '../../utils/swal';
import ImageUpload from '../../components/ImageUpload';
import { schoolService } from '../../services/schoolService';

type TabType = 'identity' | 'contact' | 'profile' | 'appearance' | 'footer';

export default function AdminSettings() {
  const { school, setSchool } = useSchoolStore();
  const [activeTab, setActiveTab] = useState<TabType>('identity');
  
  const [themeColor, setThemeColor] = useState(school?.theme_color || '#1E90FF');
  const [secondaryColor, setSecondaryColor] = useState(school?.secondary_color || '#f59e0b');
  const [schoolName, setSchoolName] = useState(school?.name || '');
  const [tagline, setTagline] = useState(school?.tagline || '');
  const [logoUrl, setLogoUrl] = useState(school?.logo_url || '');
  const [address, setAddress] = useState(school?.address || '');
  const [phone, setPhone] = useState(school?.phone || '');
  const [email, setEmail] = useState(school?.email || '');
  const [vision, setVision] = useState(school?.vision || '');
  const [mission, setMission] = useState(school?.mission || '');
  const [footerDescription, setFooterDescription] = useState(school?.footer_description || '');
  
  const [footerLinks, setFooterLinks] = useState(school?.footer_links || [
    { label: 'Tentang Kami', url: '/profile' },
    { label: 'Pendaftaran', url: '/contact' },
    { label: 'Kalender Akademik', url: '/announcements' },
    { label: 'Direktori Guru', url: '/teachers' },
    { label: 'Hubungi Kami', url: '/contact' },
  ]);
  
  const [psbText, setPsbText] = useState(school?.psb_button?.text || 'PSB 2025');
  const [psbLink, setPsbLink] = useState(school?.psb_button?.link || '/contact');
  const [psbActive, setPsbActive] = useState(school?.psb_button?.is_active !== false);
  
  const [socialLinks, setSocialLinks] = useState({
    whatsapp: school?.social_links?.whatsapp || '',
    facebook: school?.social_links?.facebook || '',
    twitter: school?.social_links?.twitter || '',
    instagram: school?.social_links?.instagram || '',
    youtube: school?.social_links?.youtube || '',
    tiktok: school?.social_links?.tiktok || '',
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!school) return;
    setIsSaving(true);
    
    try {
      const updates = {
        name: schoolName,
        tagline: tagline,
        logo_url: logoUrl,
        theme_color: themeColor,
        secondary_color: secondaryColor,
        address: address,
        phone: phone,
        email: email,
        vision: vision,
        mission: mission,
        footer_description: footerDescription,
        footer_links: footerLinks,
        social_links: socialLinks,
        psb_button: {
          text: psbText,
          link: psbLink,
          is_active: psbActive,
        }
      };

      const updatedSchool = await schoolService.updateSchool(school.id, updates);
      
      if (updatedSchool) {
        setSchool(updatedSchool);
        
        // Update CSS variables directly for immediate effect
        document.documentElement.style.setProperty('--color-primary', themeColor);
        document.documentElement.style.setProperty('--color-secondary', secondaryColor);
        
        toast.fire({
          icon: 'success',
          title: 'Pengaturan Berhasil Disimpan'
        });
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.fire({
        icon: 'error',
        title: 'Gagal menyimpan pengaturan'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'identity', label: 'Identitas', icon: Building2 },
    { id: 'contact', label: 'Kontak', icon: Phone },
    { id: 'profile', label: 'Profil', icon: FileText },
    { id: 'appearance', label: 'Tampilan', icon: Palette },
    { id: 'footer', label: 'Footer', icon: LinkIcon },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pengaturan Website</h1>
          <p className="text-slate-500 mt-1">Konfigurasi identitas, tampilan, dan informasi sekolah Anda.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all disabled:opacity-70"
          style={{ backgroundColor: themeColor }}
        >
          <Save className="w-5 h-5" />
          {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Tabs Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
                style={activeTab === tab.id ? { backgroundColor: themeColor } : {}}
              >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Tab Content */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[600px]">
          {activeTab === 'identity' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Identitas Sekolah</h2>
                  <p className="text-sm text-slate-500">Informasi dasar tentang sekolah Anda.</p>
                </div>
              </div>

              <div className="space-y-6">
                <ImageUpload 
                  label="Logo Sekolah"
                  value={logoUrl}
                  onChange={setLogoUrl}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nama Sekolah</label>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="Contoh: SMA Negeri 1 Jakarta"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Tagline Sekolah</label>
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="Contoh: Membentuk Generasi Unggul"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Informasi Kontak</h2>
                  <p className="text-sm text-slate-500">Bagaimana pengunjung dapat menghubungi sekolah.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Alamat Lengkap</label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="Jl. Pendidikan No. 1, Jakarta"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nomor Telepon</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="+62 812 3456 7890"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Sekolah</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="info@sekolah.sch.id"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Profil Sekolah</h2>
                  <p className="text-sm text-slate-500">Visi, misi, dan deskripsi sekolah.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Visi Sekolah</label>
                  <textarea
                    value={vision}
                    onChange={(e) => setVision(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="Menjadi institusi pendidikan terdepan..."
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Misi Sekolah</label>
                  <textarea
                    value={mission}
                    onChange={(e) => setMission(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="1. Menyelenggarakan pendidikan berkualitas..."
                    rows={6}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Deskripsi Singkat (Footer)</label>
                  <textarea
                    value={footerDescription}
                    onChange={(e) => setFooterDescription(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="Deskripsi singkat untuk bagian bawah website..."
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                  <Palette className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Tampilan & Gaya</h2>
                  <p className="text-sm text-slate-500">Sesuaikan warna dan elemen visual website.</p>
                </div>
              </div>

              <div className="space-y-8">
                {/* Colors */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700">Warna Utama</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="color"
                        value={themeColor}
                        onChange={(e) => setThemeColor(e.target.value)}
                        className="h-14 w-20 p-1 rounded-xl border border-slate-200 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={themeColor}
                        onChange={(e) => setThemeColor(e.target.value)}
                        className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700">Warna Sekunder</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="color"
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        className="h-14 w-20 p-1 rounded-xl border border-slate-200 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>
                </div>

                {/* PSB Button */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-800">Tombol PSB</h3>
                    <button
                      onClick={() => setPsbActive(!psbActive)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                        psbActive ? 'bg-primary' : 'bg-slate-300'
                      }`}
                      style={psbActive ? { backgroundColor: themeColor } : {}}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          psbActive ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  {psbActive && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Teks Tombol</label>
                        <input
                          type="text"
                          value={psbText}
                          onChange={(e) => setPsbText(e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Link Tombol</label>
                        <input
                          type="text"
                          value={psbLink}
                          onChange={(e) => setPsbLink(e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Social Links */}
                <div className="space-y-4">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-slate-400" /> Media Sosial
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'whatsapp', icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
                      { id: 'facebook', icon: Facebook, color: '#1877F2', label: 'Facebook' },
                      { id: 'instagram', icon: Instagram, color: '#E4405F', label: 'Instagram' },
                      { id: 'youtube', icon: Youtube, color: '#FF0000', label: 'YouTube' },
                      { id: 'tiktok', icon: Music2, color: '#000000', label: 'TikTok' },
                    ].map((platform) => (
                      <div key={platform.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          <platform.icon className="w-5 h-5" style={{ color: platform.color }} />
                        </div>
                        <input
                          type="text"
                          value={(socialLinks as Record<string, string>)[platform.id]}
                          onChange={(e) => setSocialLinks({ ...socialLinks, [platform.id]: e.target.value })}
                          className="flex-1 bg-transparent border-none p-0 text-sm focus:ring-0"
                          placeholder={`Link ${platform.label}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'footer' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                  <LinkIcon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Tautan Cepat Footer</h2>
                  <p className="text-sm text-slate-500">Kelola daftar tautan yang muncul di bagian bawah website.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  {footerLinks.map((link, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 group hover:border-primary/30 transition-colors">
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Label</label>
                          <input
                            type="text"
                            value={link.label}
                            onChange={(e) => {
                              const newLinks = [...footerLinks];
                              newLinks[index].label = e.target.value;
                              setFooterLinks(newLinks);
                            }}
                            className="w-full bg-white p-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            placeholder="Contoh: Tentang Kami"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">URL / Path</label>
                          <input
                            type="text"
                            value={link.url}
                            onChange={(e) => {
                              const newLinks = [...footerLinks];
                              newLinks[index].url = e.target.value;
                              setFooterLinks(newLinks);
                            }}
                            className="w-full bg-white p-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            placeholder="Contoh: /profile"
                          />
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          const newLinks = footerLinks.filter((_, i) => i !== index);
                          setFooterLinks(newLinks);
                        }}
                        className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={() => setFooterLinks([...footerLinks, { label: '', url: '' }])}
                  className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-colors w-full justify-center border-2 border-dashed border-primary/20"
                  style={{ color: themeColor }}
                >
                  <Plus className="w-5 h-5" />
                  Tambah Tautan Baru
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
