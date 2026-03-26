import { supabase, isSupabaseConfigured } from './supabase';
import { School } from '../store/schoolStore';

const MOCK_SCHOOLS: School[] = [
  {
    id: 'school-1',
    domain: 'localhost',
    name: 'Sekolah Kami',
    logo_url: 'https://picsum.photos/seed/school1/200/200',
    theme_color: '#1E90FF',
    address: 'Jl. Pendidikan No. 1, Jakarta',
    phone: '+62 812 3456 7890',
    email: 'info@sekolahkami.sch.id',
    admin_email: 'smpn6@gmail.com',
    admin_password: 'password123',
    vision: 'Menjadi institusi pendidikan terdepan yang menghasilkan lulusan berkarakter, inovatif, dan berwawasan global.',
    mission: '1. Menyelenggarakan pendidikan berkualitas yang berocenter pada siswa.\n2. Mengembangkan potensi akademik dan non-akademik secara optimal.\n3. Menanamkan nilai-nilai moral dan etika dalam kehidupan sehari-hari.\n4. Mendorong pemanfaatan teknologi untuk pembelajaran dan inovasi.',
    footer_description: 'SMA Negeri 1 Example adalah sekolah menengah atas unggulan yang berkomitmen untuk memberikan pendidikan terbaik bagi generasi masa depan.',
    tagline: 'CONTOH KOTASEKOLAH',
    psb_button: {
      text: 'PSB 2025',
      link: '/contact',
      is_active: true
    },
    social_links: {
      whatsapp: 'https://wa.me/6281234567890',
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      tiktok: 'https://tiktok.com'
    },
    features_enabled: { 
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
    },
    hero_settings: {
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
      subtitle: 'Selamat datang di SMA Negeri 1 Example, tempat di mana potensi setiap siswa dipupuk untuk mencapai prestasi gemilang.',
      image_url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      button1_text: 'Jelajahi Kampus',
      button1_link: '/tentang',
      button2_text: 'Tur Virtual',
      button2_link: '/fasilitas'
    },
    cta_settings: {
      title: 'Siap Bergabung dengan Keluarga SMA Negeri 1 Example?',
      subtitle: 'Penerimaan siswa baru dibuka untuk tahun ajaran mendatang. Ambil langkah pertama menuju masa depan cerah bagi anak Anda.',
      button1_text: 'Daftar Sekarang',
      button1_link: '/contact',
      button2_text: 'Hubungi Kami',
      button2_link: '/contact'
    },
    popup_settings: { is_active: false, image_url: '', button_text: 'Lihat Detail', button_link: '/' },
    stats: [
      { id: '1', label: 'Kelas Ditawarkan', value: '15+', icon: 'GraduationCap' },
      { id: '2', label: 'Fakultas & Staf', value: '45+', icon: 'Users' },
      { id: '3', label: 'Siswa Lulus', value: '1,200+', icon: 'UserCheck' },
      { id: '4', label: 'Penghargaan', value: '50+', icon: 'Trophy' },
    ],
    created_at: new Date().toISOString(),
  },
  {
    id: 'school-2',
    domain: 'smkn2.sch.id',
    name: 'SMK Negeri 2 Example',
    logo_url: 'https://picsum.photos/seed/school2/200/200',
    theme_color: '#10b981',
    address: 'Jl. Kejuruan No. 2, Bandung',
    phone: '+62 812 9876 5432',
    email: 'info@smkn2example.sch.id',
    vision: 'Menjadi pusat pendidikan vokasi yang unggul, menghasilkan lulusan kompeten, profesional, dan siap kerja di era global.',
    mission: '1. Menyelenggarakan pendidikan kejuruan yang relevan dengan kebutuhan industri.\n2. Meningkatkan kompetensi siswa melalui praktik kerja lapangan dan sertifikasi.\n3. Membangun kemitraan strategis dengan dunia usaha dan dunia industri (DUDI).\n4. Menanamkan jiwa kewirausahaan dan etos kerja yang tinggi.',
    footer_description: 'SMK Negeri 2 Example adalah sekolah kejuruan terkemuka yang fokus pada pengembangan keterampilan praktis dan kesiapan kerja siswa.',
    features_enabled: { prestasi: true, galeri: true, guru: true, blog: true, agenda: true, testimoni: true },
    hero_settings: {
      title: 'Membangun Karir, Menciptakan Inovasi',
      subtitle: 'Selamat datang di SMK Negeri 2 Example, tempat di mana keterampilan diasah dan masa depan profesional dimulai.',
      image_url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      button1_text: 'Jelajahi Kampus',
      button1_link: '/tentang',
      button2_text: 'Tur Virtual',
      button2_link: '/fasilitas'
    },
    popup_settings: { is_active: false, image_url: '', button_text: 'Lihat Detail', button_link: '/' },
    stats: [
      { id: '1', label: 'Siswa Aktif', value: '800+', icon: 'Users' },
      { id: '2', label: 'Guru & Staf', value: '60+', icon: 'UserCheck' },
      { id: '3', label: 'Prestasi', value: '120+', icon: 'Trophy' },
      { id: '4', label: 'Ekstrakurikuler', value: '18', icon: 'Star' },
    ],
    created_at: new Date().toISOString(),
  }
];

export const schoolService = {
  async getSchoolByDomain(domain: string): Promise<School | null> {
    if (!isSupabaseConfigured()) {
      const school = MOCK_SCHOOLS.find(s => s.domain === domain) || MOCK_SCHOOLS[0];
      return new Promise(resolve => setTimeout(() => resolve(school), 500));
    }

    try {
      const { data, error } = await supabase
        .from('school_profile')
        .select('*')
        .eq('domain', domain)
        .maybeSingle();

      if (error) {
        console.error('Error fetching school:', error);
        // Fallback to mock data for preview purposes if real DB fails
        return MOCK_SCHOOLS.find(s => s.domain === domain) || MOCK_SCHOOLS[0];
      }

      if (!data) {
        // Fallback to mock data if no school is found for this domain
        return MOCK_SCHOOLS.find(s => s.domain === domain) || MOCK_SCHOOLS[0];
      }

      return data as School;
    } catch (err) {
      console.error('Exception fetching school:', err);
      return MOCK_SCHOOLS.find(s => s.domain === domain) || MOCK_SCHOOLS[0];
    }
  },

  async getAllSchools(): Promise<School[]> {
    if (!isSupabaseConfigured()) {
      return new Promise(resolve => setTimeout(() => resolve(MOCK_SCHOOLS), 500));
    }

    try {
      const { data, error } = await supabase
        .from('school_profile')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching all schools:', error);
        return MOCK_SCHOOLS;
      }

      return data as School[];
    } catch (err) {
      console.error('Exception fetching all schools:', err);
      return MOCK_SCHOOLS;
    }
  },

  async createSchool(school: Partial<School>): Promise<School | null> {
    if (!isSupabaseConfigured()) {
      const newSchool = { ...school, id: `school-${Date.now()}`, created_at: new Date().toISOString() } as School;
      MOCK_SCHOOLS.push(newSchool);
      return new Promise(resolve => setTimeout(() => resolve(newSchool), 500));
    }

    try {
      const { data, error } = await supabase
        .from('school_profile')
        .insert([school])
        .select()
        .single();

      if (error) {
        console.error('Error creating school:', error);
        throw error;
      }

      return data as School;
    } catch (err) {
      console.error('Exception creating school:', err);
      throw err;
    }
  },

  async updateSchool(id: string, updates: Partial<School>): Promise<School | null> {
    if (!isSupabaseConfigured()) {
      const index = MOCK_SCHOOLS.findIndex(s => s.id === id);
      if (index !== -1) {
        MOCK_SCHOOLS[index] = { ...MOCK_SCHOOLS[index], ...updates };
        return new Promise(resolve => setTimeout(() => resolve(MOCK_SCHOOLS[index]), 500));
      }
      return null;
    }

    try {
      const { data, error } = await supabase
        .from('school_profile')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating school:', error);
        throw error;
      }

      return data as School;
    } catch (err) {
      console.error('Exception updating school:', err);
      throw err;
    }
  },

  async deleteSchool(id: string): Promise<boolean> {
    if (!isSupabaseConfigured()) {
      const index = MOCK_SCHOOLS.findIndex(s => s.id === id);
      if (index !== -1) {
        MOCK_SCHOOLS.splice(index, 1);
        return new Promise(resolve => setTimeout(() => resolve(true), 500));
      }
      return false;
    }

    try {
      const { error } = await supabase
        .from('school_profile')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting school:', error);
        throw error;
      }

      return true;
    } catch (err) {
      console.error('Exception deleting school:', err);
      throw err;
    }
  }
};
