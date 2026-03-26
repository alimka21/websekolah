import React, { useState, useEffect } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { useTestimonialStore } from '../../store/testimonialStore';
import { useAgendaStore, Agenda } from '../../store/agendaStore';
import { useDocumentStore, Document } from '../../store/documentStore';
import { useBlogStore } from '../../store/blogStore';
import { motion } from 'framer-motion';
import { useTeacherStore } from '../../store/teacherStore';
import { useAchievementStore } from '../../store/achievementStore';
import { useGalleryStore } from '../../store/galleryStore';
import { Link, useLocation } from 'react-router-dom';
import { 
  GraduationCap, Users, BookOpen, 
  Award, Trophy, Calendar, Clock, MapPin, Globe,
  CheckCircle, UserCheck, Star, ArrowRight, ArrowLeft, Quote, Flag, Eye, User, Image as ImageIcon, ZoomIn, FolderOpen, FileText, MessageSquareQuote, X
} from 'lucide-react';

export default function Home() {
  const { school } = useSchoolStore();
  const { getTestimonialsBySchoolId } = useTestimonialStore();
  const { getAgendasBySchoolId, calendarImageUrl } = useAgendaStore();
  const { getDocumentsBySchoolId } = useDocumentStore();
  const { getPostsBySchoolId } = useBlogStore();
  const { getTeachersBySchoolId } = useTeacherStore();
  const { getAchievementsBySchoolId } = useAchievementStore();
  const { getImagesBySchoolId } = useGalleryStore();
  const location = useLocation();
  
  const agendas = getAgendasBySchoolId(school?.id);
  const posts = getPostsBySchoolId(school?.id);
  const teachers = getTeachersBySchoolId(school?.id);
  const achievements = getAchievementsBySchoolId(school?.id);
  const testimonials = getTestimonialsBySchoolId(school?.id);
  const documents = getDocumentsBySchoolId(school?.id);
  const galleryImages = getImagesBySchoolId(school?.id);

  const [selectedAgenda, setSelectedAgenda] = useState<Agenda | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [activityIndex, setActivityIndex] = useState(0);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const StatIcon = ({ iconName, className }: { iconName: string, className?: string }) => {
    const icons: Record<string, React.ElementType> = {
      GraduationCap,
      Users,
      UserCheck,
      Trophy,
      Star,
      Award,
      BookOpen,
      CheckCircle
    };
    const Icon = icons[iconName] || GraduationCap;
    return <Icon className={className} />;
  };

  const slides = (school?.hero_settings?.slides as Record<string, unknown>[]) || [
    {
      image: school?.hero_settings?.image_url || `https://picsum.photos/seed/${school?.id}-hero1/1920/1080`,
      title: school?.hero_settings?.title || 'Membentuk Pemimpin',
      subtitle: school?.hero_settings?.subtitle || 'Masa Depan',
      desc: 'Tradisi keunggulan dalam pendidikan, pembentukan karakter, dan pengabdian masyarakat.'
    },
    {
      image: `https://picsum.photos/seed/${school?.id}-hero2/1920/1080`,
      title: 'Fasilitas Modern',
      subtitle: 'Standar Global',
      desc: 'Lingkungan belajar yang inspiratif dengan teknologi terkini.'
    },
    {
      image: `https://picsum.photos/seed/${school?.id}-hero3/1920/1080`,
      title: 'Prestasi Gemilang',
      subtitle: 'Tingkat Nasional',
      desc: 'Mendorong siswa untuk mencapai potensi maksimal mereka di berbagai bidang.'
    }
  ];

  const mappedSlides = slides.map((s: Record<string, unknown>) => ({
    image: s.image_url as string || s.image as string,
    title: s.title as string,
    subtitle: s.subtitle as string,
    desc: s.desc as string
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    if (galleryImages.length > 3) {
      const timer = setInterval(() => {
        setGalleryIndex((prev) => (prev + 1) % (galleryImages.length - 2));
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [galleryImages.length]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const featuredAgenda = agendas.length > 0 ? agendas[0] : null;
  const agendaItems = agendas.length > 1 ? agendas.slice(1, 4) : [];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div id="beranda" className="relative w-full">
        <div className="w-full h-[600px] lg:h-[700px] relative overflow-hidden group bg-slate-900">
          {mappedSlides.map((slide, index) => (
            <div 
              key={index}
              className={`absolute inset-0 bg-cover bg-center bg-fixed transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`} 
              style={{ backgroundImage: `url('${slide.image}')` }}
            ></div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/50 to-slate-900/80"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-8 h-full flex flex-col justify-center items-center text-center z-10">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/90 text-slate-900 text-xs font-bold mb-4 backdrop-blur-sm shadow-lg">
                <CheckCircle className="w-4 h-4" />
                {(school?.hero_settings?.badge_text as string) || "Sekolah Bertaraf Internasional"}
              </div>
              <h1 className="text-white text-4xl lg:text-6xl font-black leading-[1.15] tracking-wide mb-4 drop-shadow-lg transition-all duration-500">
                {mappedSlides[currentSlide]?.title}
              </h1>
              <p className="text-slate-100 text-lg lg:text-xl font-light mb-8 max-w-2xl mx-auto leading-loose tracking-wider drop-shadow-md transition-all duration-500 opacity-90">
                {mappedSlides[currentSlide]?.desc}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to={(school?.hero_settings?.button1_link as string) || "/#profil"} className="px-8 py-4 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-xl shadow-primary/40">
                  {(school?.hero_settings?.button1_text as string) || "Jelajahi Kampus Kami"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to={(school?.hero_settings?.button2_link as string) || "/galeri"} className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-lg font-bold hover:bg-white/20 transition-colors shadow-lg inline-flex items-center justify-center">
                  {(school?.hero_settings?.button2_text as string) || "Tur Virtual"}
                </Link>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-8 right-8 flex gap-2 z-20">
            <button 
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors shadow-lg"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {slides.map((_, index) => (
              <button 
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-12 bg-secondary shadow-sm' : 'w-3 bg-white/30 backdrop-blur-sm'}`}
              ></button>
            ))}
          </div>
        </div>
      </div>

      {/* Headmaster & Profile Section */}
      {school?.features_enabled?.sambutan !== false && (
      <section id="profil" className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 translate-x-32 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex flex-col gap-16">
            
            {/* Headmaster Welcome & School Profile (One Row) */}
            <div className="w-full max-w-7xl mx-auto mb-16">
              <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                {/* Headmaster Photo (Portrait) */}
                <div className="lg:col-span-3">
                  <div className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg relative bg-slate-200 group">
                    <img 
                      alt="Potret Kepala Sekolah" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      src={`https://picsum.photos/seed/${school?.id}-principal/600/800`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900/80 to-transparent text-white">
                      <div className="font-bold text-lg">Dr. Budi Santoso, M.Pd.</div>
                      <div className="text-xs text-white/60">Kepala Sekolah</div>
                    </div>
                  </div>
                </div>

                {/* Welcome Message */}
                <div className="lg:col-span-5 flex flex-col justify-center bg-surface-light p-8 rounded-2xl shadow-sm border border-slate-100">
                  <span className="text-primary font-bold tracking-wider text-xs uppercase mb-2 block">Sambutan Kepala Sekolah</span>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">Membina Masa Depan, Menginspirasi Keunggulan</h2>
                  <div className="relative">
                    <Quote className="w-8 h-8 text-secondary opacity-20 absolute -top-2 -left-2" />
                    <p className="text-slate-600 italic mb-6 leading-relaxed pl-6">
                      "Selamat datang di {school?.name || 'Sekolah Kami'}. Kami berdedikasi untuk membina lingkungan yang mendukung dan menantang di mana setiap anak dapat menemukan potensi unik mereka."
                    </p>
                  </div>
                  <Link to="/sambutan-kepala-sekolah" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all text-sm">
                    Baca Selengkapnya <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Visi & Misi */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="flex-1 bg-white p-6 rounded-2xl border-l-4 border-primary shadow-md hover:shadow-lg transition-shadow">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Eye className="w-4 h-4 text-primary" /> Visi Kami
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Menjadi institusi utama yang diakui secara global atas keunggulan dalam inovasi, inklusivitas, dan kesuksesan siswa di masa depan.
                    </p>
                  </div>
                  <div className="flex-1 bg-white p-6 rounded-2xl border-l-4 border-secondary shadow-md hover:shadow-lg transition-shadow">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Flag className="w-4 h-4 text-secondary" /> Misi Kami
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Memberikan pendidikan holistik yang memberdayakan siswa menjadi pemikir kritis, pemimpin yang welas asih, dan warga global yang bertanggung jawab.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      )}

      {/* Stats Section */}
      {school?.features_enabled?.stats !== false && (
      <section className="relative py-20 bg-gradient-to-br from-primary via-primary/80 to-primary/60 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(school?.stats || [
              { id: '1', label: 'Kelas Ditawarkan', value: '15+', icon: 'GraduationCap' },
              { id: '2', label: 'Fakultas & Staf', value: '45+', icon: 'Users' },
              { id: '3', label: 'Siswa Lulus', value: '1,200+', icon: 'UserCheck' },
              { id: '4', label: 'Penghargaan', value: '50+', icon: 'Trophy' },
            ]).map((stat: { id: string; label: string; value: string; icon: string }) => (
              <div 
                key={stat.id} 
                className="group relative p-8 rounded-3xl bg-white shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                    <StatIcon iconName={stat.icon} className="w-8 h-8 text-primary" />
                  </div>
                  <div className="font-black text-5xl text-slate-900 mb-2 tracking-tighter drop-shadow-sm">{stat.value}</div>
                  <div className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Our Team Section */}
      {school?.features_enabled?.guru !== false && (
      <section id="guru" className="py-16 bg-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-12">
            <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">
              {(school?.section_settings?.teachers as Record<string, unknown>)?.title as string || 'Tim Kami'}
            </span>
            <h2 className="text-3xl font-bold text-slate-900">
              {(school?.section_settings?.teachers as Record<string, unknown>)?.subtitle as string || 'Kenali Fakultas Kami yang Berdedikasi'}
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.slice(0, 4).map((staff, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                <div className="aspect-[4/5] bg-slate-200 relative overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                    style={{ backgroundImage: `url('${staff.imageUrl || `https://picsum.photos/seed/${school?.id}-staff-${staff.id}/400/500`}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                    <Link to={`/teachers/${staff.id}`} className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-lg">
                      Lihat Profil
                    </Link>
                  </div>
                </div>
                <div className="p-6 text-center flex-grow">
                  <h4 className="text-lg font-bold text-slate-900 mb-1">{staff.name}</h4>
                  <p className="text-primary font-medium text-sm mb-2">{staff.role}</p>
                  <p className="text-text-muted text-xs line-clamp-2">{(staff as unknown as Record<string, unknown>).bio as string || staff.subject}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <Link to="/teachers" className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary rounded-lg text-primary font-bold hover:bg-primary hover:text-white transition-all active:scale-95">
              Lihat Semua Staf
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* Our Achievements Section */}
      {school?.features_enabled?.prestasi !== false && (
      <section className="py-16 bg-surface-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block p-3 rounded-full bg-primary/10 mb-4">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
              {(school?.section_settings?.achievements as Record<string, unknown>)?.title as string || 'Prestasi Kami'}
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              {(school?.section_settings?.achievements as Record<string, unknown>)?.subtitle as string || 'Mengakui keunggulan di seluruh komunitas kami, dari penghargaan institusional hingga kemenangan individu.'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.slice(0, 3).map((item, i) => (
              <div key={i} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
                <div className="relative h-64 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-1000" 
                    style={{ backgroundImage: `url('${item.imageUrl || `https://picsum.photos/seed/${school?.id}-achieve-${item.id}/600/400`}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute top-4 right-4 bg-secondary text-slate-900 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                    {item.year || ((item as unknown as Record<string, unknown>).date as string)?.split('-')[0]}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow relative">
                  <div className="absolute -top-10 left-8 w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-slate-50 group-hover:-translate-y-2 transition-transform duration-500">
                    <Trophy className="w-10 h-10 text-primary" />
                  </div>
                  <div className="mt-10">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors text-slate-900 leading-tight">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                      {item.desc || (item as unknown as Record<string, unknown>).description as string}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/prestasi" className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 inline-flex items-center gap-2 active:scale-95">
              Lihat Semua Prestasi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* Latest from the Blog Section */}
      {school?.features_enabled?.blog !== false && (
      <section id="berita" className="py-16 lg:py-24 bg-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">
                {(school?.section_settings?.blog as Record<string, unknown>)?.title as string || 'Pembaruan'}
              </span>
              <h2 className="text-3xl font-bold text-slate-900">
                {(school?.section_settings?.blog as Record<string, unknown>)?.subtitle as string || 'Terbaru dari Blog'}
              </h2>
            </div>
            <Link to="/blog" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              Baca semua tulisan <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Featured Post */}
            {posts.length > 0 && (
            <article className="w-full lg:w-[60%] flex-shrink-0 group cursor-pointer">
              <Link to={`/blog/${posts[0].id}`} className="block h-full bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200 flex flex-col">
                <div className="relative h-64 sm:h-96 overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-secondary text-slate-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-md uppercase tracking-wider">{posts[0].category}</div>
                  <div 
                    className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                    style={{ backgroundImage: `url('${posts[0].imageUrl || `https://picsum.photos/seed/${school?.id}-blog-main/800/600`}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60"></div>
                </div>
                <div className="p-6 sm:p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-primary" /> {posts[0].date}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="flex items-center gap-1"><User className="w-4 h-4 text-primary" /> Oleh {posts[0].author}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors leading-tight">
                    {posts[0].title}
                  </h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-6 line-clamp-3" dangerouslySetInnerHTML={{ __html: posts[0].content.replace(/<[^>]*>?/gm, '') }}>
                  </p>
                  <div className="mt-auto">
                    <span className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all group-hover:translate-x-1">
                      Baca Artikel Lengkap <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
            )}
            
            {/* Smaller Posts */}
            <div className="w-full lg:w-[40%] flex flex-col gap-4">
              {posts.slice(1, 6).map((post, i) => (
                <Link key={i} to={`/blog/${post.id}`} className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer hover:border-primary/30 flex gap-4 items-center h-24">
                  <div className="w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden relative">
                    <div 
                      className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                      style={{ backgroundImage: `url('${post.imageUrl || `https://picsum.photos/seed/${school?.id}-blog-${post.id}/200/150`}')` }}
                    ></div>
                  </div>
                  <div className="flex flex-col justify-center py-1 overflow-hidden w-full">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-1">{post.title}</h4>
                    <div className="flex items-center justify-between mt-auto w-full">
                      <span className="text-xs text-text-muted">{post.date}</span>
                      <span className="text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">Baca selengkapnya</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Extracurriculars Section */}
      {school?.features_enabled?.ekstrakurikuler !== false && (
      <section id="akademik" className="relative py-16 lg:py-24 bg-gradient-to-br from-primary via-primary/80 to-primary/60 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-2xl">
              <span className="text-white font-bold tracking-widest text-xs uppercase mb-3 block">
                {(school?.section_settings?.extracurricular as Record<string, unknown>)?.title as string || 'Ekstrakurikuler'}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                {(school?.section_settings?.extracurricular as Record<string, unknown>)?.subtitle as string || 'Kegiatan Sekolah'}
              </h2>
              <div className="w-20 h-1.5 bg-secondary mt-6 rounded-full"></div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setActivityIndex(prev => Math.max(0, prev - 1))}
                disabled={activityIndex === 0}
                className={`p-4 rounded-2xl transition-all ${activityIndex === 0 ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-white/10 text-white hover:bg-white/20 active:scale-95'}`}
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setActivityIndex(prev => Math.min(1, prev + 1))}
                disabled={activityIndex === 1}
                className={`p-4 rounded-2xl transition-all ${activityIndex === 1 ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-white/10 text-white hover:bg-white/20 active:scale-95'}`}
              >
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Liga Sepak Bola', desc: 'Kejuaraan antar sekolah tahunan yang menumbuhkan kerja sama tim.', img: 1 },
              { title: 'Musik & Teater', desc: 'Program seni ekspresif dengan produksi tahunan.', img: 2 },
              { title: 'Klub Robotika', desc: 'Membangun masa depan dengan rekayasa langsung.', img: 3 },
              { title: 'Pengabdian Masyarakat', desc: 'Terlibat dengan komunitas lokal untuk dampak positif.', img: 4 },
              { title: 'Pramuka', desc: 'Membentuk karakter dan kemandirian siswa.', img: 5 },
              { title: 'Klub Sains', desc: 'Eksplorasi dunia sains melalui eksperimen menarik.', img: 6 },
              { title: 'Seni Lukis', desc: 'Mengembangkan kreativitas melalui media visual.', img: 7 },
              { title: 'Basket', desc: 'Latihan fisik dan strategi dalam olahraga basket.', img: 8 },
            ].slice(activityIndex * 4, (activityIndex + 1) * 4).map((activity, i) => (
              <motion.div 
                key={activity.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-primary/20 transition-all duration-500"
              >
                <div className="h-48 overflow-hidden relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                    style={{ backgroundImage: `url('https://picsum.photos/seed/${school?.id}-activity-${i + activityIndex * 4}/600/400')` }}
                  ></div>
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{activity.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">{activity.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        </section>
      )}

      {/* Agenda & Downloads Section */}
      {school?.features_enabled?.agenda !== false && (
      <section className="py-16 lg:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Agenda */}
            <div className="w-full lg:w-1/2">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Agenda & Acara</span>
                  <h2 className="text-3xl font-bold text-slate-900">Kalender Sekolah</h2>
                </div>
                <Link to="/announcements" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm">
                  Lihat Semua <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="flex flex-col gap-4">
                {/* Featured Event */}
                {featuredAgenda && (
                <div 
                  className="relative rounded-xl overflow-hidden group shadow-lg mb-4 h-[250px] cursor-pointer"
                  onClick={() => setSelectedAgenda(featuredAgenda)}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    style={{ backgroundImage: `url(${calendarImageUrl})` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                  <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-2 text-center min-w-[60px] shadow-lg">
                    <span className="block text-secondary font-black text-xl leading-none">{featuredAgenda.date}</span>
                    <span className="block text-white text-[10px] font-bold uppercase tracking-wider mt-1">{featuredAgenda.month}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-secondary text-slate-900 text-[10px] font-bold mb-2">
                      <Award className="w-3 h-3" />
                      Acara Unggulan
                    </div>
                    <h3 className="text-white text-xl font-bold mb-1 leading-tight">{featuredAgenda.title}</h3>
                    <div className="flex items-center gap-4 text-slate-300 text-xs">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-secondary" />
                        {featuredAgenda.time}
                      </span>
                      {featuredAgenda.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-secondary" />
                          {featuredAgenda.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                )}
                
                {/* Other Events */}
                {agendaItems.map((event, i) => (
                  <div 
                    key={i} 
                    className="bg-white p-4 rounded-xl border border-slate-200 flex gap-4 hover:border-primary/50 transition-colors shadow-sm items-center group cursor-pointer"
                    onClick={() => setSelectedAgenda(event)}
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-lg flex flex-col items-center justify-center text-center border border-primary/20 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-colors">
                      <span className="text-lg font-black text-slate-900 group-hover:text-white">{event.date}</span>
                      <span className="text-[10px] uppercase font-bold text-text-muted group-hover:text-white/80">{event.month}</span>
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 text-[10px] text-text-muted mb-0.5">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span>{event.type}</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">{event.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Downloads */}
            <div className="w-full lg:w-1/2">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Unduhan</span>
                  <h2 className="text-3xl font-bold text-slate-900">Dokumen Resmi</h2>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
                <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <FolderOpen className="w-6 h-6 text-secondary" />
                    <p className="text-slate-200 text-sm font-medium">Surat Edaran Terbaru</p>
                  </div>
                  <Link to="/documents" className="text-xs text-secondary font-bold hover:underline">Lihat Semua</Link>
                </div>
                <div className="divide-y divide-slate-100 flex-grow">
                  {documents.slice(0, 5).map((doc, i) => (
                    <div 
                      key={i} 
                      className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                      onClick={() => setSelectedDocument(doc)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0 text-red-500">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-base">{doc.title}</h3>
                          <div className="flex items-center gap-3 text-[10px] text-text-muted mt-0.5">
                            <span>{doc.date}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            <span>{doc.size}</span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      )}

      {/* Testimonials Section */}
      {school?.features_enabled?.testimoni !== false && testimonials.length > 0 && (
        <section id="testimoni" className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                <MessageSquareQuote className="w-4 h-4 mr-2" />
                Testimoni
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">{school?.section_text?.testimoni_title || 'Apa Kata Mereka?'}</h2>
              <p className="text-slate-600 text-lg">{school?.section_text?.testimoni_subtitle || 'Pengalaman nyata dari siswa, orang tua, dan alumni kami.'}</p>
            </div>

            <div className="relative max-w-6xl mx-auto">
              {testimonials.length > 3 ? (
                <>
                  <div className="overflow-hidden px-4">
                    <motion.div 
                      className="flex gap-8"
                      animate={{ x: `calc(-${testimonialIndex * (100 / (window.innerWidth < 768 ? 1 : 3))}%)` }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="min-w-full md:min-w-[calc(33.333%-21.33px)] flex-shrink-0">
                          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-full flex flex-col">
                            <Quote className="w-10 h-10 text-primary/20 mb-6" />
                            <p className="text-slate-700 italic mb-8 flex-1 leading-relaxed">
                              "{testimonial.content}"
                            </p>
                            <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                              <img 
                                src={testimonial.imageUrl} 
                                alt={testimonial.name} 
                                className="w-14 h-14 rounded-full object-cover ring-4 ring-primary/10"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h4 className="font-bold text-slate-900 text-lg">{testimonial.name}</h4>
                                <p className="text-primary font-medium text-sm">{testimonial.role}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </div>
                  
                  <button 
                    onClick={prevTestimonial}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-primary hover:scale-110 transition-all z-20"
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-primary hover:scale-110 transition-all z-20"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-full flex flex-col">
                      <Quote className="w-10 h-10 text-primary/20 mb-6" />
                      <p className="text-slate-700 italic mb-8 flex-1 leading-relaxed">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                        <img 
                          src={testimonial.imageUrl} 
                          alt={testimonial.name} 
                          className="w-14 h-14 rounded-full object-cover ring-4 ring-primary/10"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-bold text-slate-900 text-lg">{testimonial.name}</h4>
                          <p className="text-primary font-medium text-sm">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {school?.features_enabled?.galeri !== false && (
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">
                {(school?.section_settings?.gallery as Record<string, unknown>)?.title as string || 'Galeri Kami'}
              </span>
              <h2 className="text-3xl font-bold text-slate-900">
                {(school?.section_settings?.gallery as Record<string, unknown>)?.subtitle as string || 'Momen Berharga di Sekolah'}
              </h2>
            </div>
            <Link to="/gallery" className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg text-sm active:scale-95">
              <ImageIcon className="w-4 h-4" /> Lihat Semua
            </Link>
          </div>
          
          <div className="relative overflow-hidden">
            <motion.div 
              className="flex"
              animate={{ x: `-${galleryIndex * (100 / (galleryImages.length > 0 ? galleryImages.length : 1))}%` }}
              style={{ width: `${(galleryImages.length / 3) * 100}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {galleryImages.map((item) => (
                <div 
                  key={item.id} 
                  className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 h-[300px] flex-shrink-0"
                  style={{ width: `${100 / (galleryImages.length > 0 ? galleryImages.length : 1)}%` }}
                  onClick={() => setSelectedGalleryImage(item.url)}
                >
                  <div className="mx-3 h-full relative rounded-2xl overflow-hidden">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                      style={{ backgroundImage: `url('${item.url}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="bg-white/20 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center mb-3">
                          <ZoomIn className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-white font-bold text-lg">{item.title}</p>
                        <p className="text-slate-200 text-xs uppercase tracking-wider font-medium">Lihat Detail</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* CTA Section */}
      {school?.features_enabled?.cta !== false && (
      <section id="kontak" className="relative py-20 bg-gradient-to-br from-primary via-primary/80 to-primary/60 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            {(school?.cta_settings?.title as string) || `Siap Bergabung dengan Keluarga ${school?.name || 'Sekolah Kami'}?`}
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            {(school?.cta_settings?.subtitle as string) || 'Penerimaan siswa baru dibuka untuk tahun ajaran mendatang. Ambil langkah pertama menuju masa depan cerah bagi anak Anda.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={(school?.cta_settings?.button1_link as string) || "/contact"} className="px-10 py-4 bg-white text-primary rounded-2xl font-black hover:bg-slate-50 transition-all shadow-xl shadow-primary/20 active:scale-95">
              {(school?.cta_settings?.button1_text as string) || "Daftar Sekarang"}
            </Link>
            <Link to={(school?.cta_settings?.button2_link as string) || "/contact"} className="px-10 py-4 bg-primary/20 backdrop-blur-md border border-white/30 text-white rounded-2xl font-black hover:bg-primary/30 transition-all active:scale-95">
              {(school?.cta_settings?.button2_text as string) || "Hubungi Kami"}
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* Agenda Modal */}
      {selectedAgenda && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedAgenda(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">Detail Agenda</h3>
              <button 
                onClick={() => setSelectedAgenda(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4">
                {selectedAgenda.type}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{selectedAgenda.title}</h4>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-5 h-5 mr-3 text-slate-400" />
                  <span>{selectedAgenda.date} {selectedAgenda.month}</span>
                </div>
                <div className="flex items-center text-slate-600">
                  <Clock className="w-5 h-5 mr-3 text-slate-400" />
                  <span>{selectedAgenda.time}</span>
                </div>
                {selectedAgenda.location && (
                  <div className="flex items-center text-slate-600">
                    <MapPin className="w-5 h-5 mr-3 text-slate-400" />
                    <span>{selectedAgenda.location}</span>
                  </div>
                )}
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-slate-700 leading-relaxed">
                  {selectedAgenda.desc || 'Informasi lebih lanjut mengenai agenda ini akan segera diperbarui.'}
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button 
                onClick={() => setSelectedAgenda(null)}
                className="px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {selectedGalleryImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm" onClick={() => setSelectedGalleryImage(null)}>
          <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedGalleryImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-secondary transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <img 
              src={selectedGalleryImage} 
              alt="Gallery Preview" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* Document Modal */}
      {selectedDocument && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          onClick={() => setSelectedDocument(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${selectedDocument.type === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-primary/10 text-primary'}`}>
                  {selectedDocument.type === 'pdf' ? <FileText className="w-5 h-5" /> : <FolderOpen className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{selectedDocument.title}</h3>
                  <p className="text-xs text-slate-500">{selectedDocument.type === 'pdf' ? selectedDocument.size : 'External Link'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a 
                  href={selectedDocument.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 hover:text-primary transition-colors"
                  title="Buka di Tab Baru"
                >
                  <ArrowRight className="w-5 h-5" />
                </a>
                <button 
                  onClick={() => setSelectedDocument(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100 overflow-hidden relative">
              {selectedDocument.type === 'pdf' ? (
                <iframe 
                  src={`${selectedDocument.url}#toolbar=0`}
                  className="w-full h-full border-none"
                  title="PDF Preview"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                    <Globe className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Dokumen Eksternal</h4>
                  <p className="text-slate-600 max-w-md mb-8">
                    Dokumen ini berada di layanan eksternal (seperti Google Drive). Klik tombol di bawah untuk membukanya.
                  </p>
                  <a 
                    href={selectedDocument.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2"
                  >
                    <Globe className="w-5 h-5" />
                    Buka Dokumen
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
