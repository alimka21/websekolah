-- ==========================================
-- SUPABASE SCHEMA UNTUK WEBSITE SEKOLAH (MULTI-TENANT)
-- ==========================================

-- Aktifkan ekstensi UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Hapus tabel jika sudah ada (Urutan penting karena foreign key)
DROP TABLE IF EXISTS public.messages CASCADE;
DROP TABLE IF EXISTS public.comments CASCADE;
DROP TABLE IF EXISTS public.pages CASCADE;
DROP TABLE IF EXISTS public.documents CASCADE;
DROP TABLE IF EXISTS public.agendas CASCADE;
DROP TABLE IF EXISTS public.gallery CASCADE;
DROP TABLE IF EXISTS public.achievements CASCADE;
DROP TABLE IF EXISTS public.teachers CASCADE;
DROP TABLE IF EXISTS public.posts CASCADE;
DROP TABLE IF EXISTS public.nav_items CASCADE;
DROP TABLE IF EXISTS public.testimonials CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP TABLE IF EXISTS public.school_profile CASCADE;

-- Hapus fungsi dan trigger jika sudah ada
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- ==========================================
-- 1. TABEL PROFIL SEKOLAH (TENANT)
-- ==========================================
CREATE TABLE public.school_profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    domain TEXT UNIQUE,
    theme_color TEXT DEFAULT '#3b82f6',
    secondary_color TEXT DEFAULT '#fbbf24',
    address TEXT,
    phone TEXT,
    email TEXT,
    logo_url TEXT,
    principal_name TEXT,
    principal_image TEXT,
    principal_message TEXT,
    vision TEXT,
    mission TEXT,
    footer_description TEXT,
    footer_links JSONB DEFAULT '[]'::jsonb,
    social_links JSONB DEFAULT '{"whatsapp": "", "facebook": "", "twitter": "", "instagram": "", "youtube": "", "tiktok": ""}'::jsonb,
    psb_button JSONB DEFAULT '{"text": "PSB 2025", "link": "/contact", "is_active": true}'::jsonb,
    tagline TEXT,
    admin_email TEXT,
    admin_password TEXT,
    features_enabled JSONB DEFAULT '{"prestasi": true, "galeri": true, "guru": true, "blog": true, "agenda": true, "testimoni": true}'::jsonb,
    popup_settings JSONB DEFAULT '{"is_active": false, "image_url": "", "button_text": "Lihat Detail", "button_link": "/"}'::jsonb,
    hero_settings JSONB DEFAULT '{"button1_text": "Lihat Program", "button1_link": "/program", "button2_text": "Hubungi Kami", "button2_link": "/kontak", "slides": []}'::jsonb,
    cta_settings JSONB DEFAULT '{"title": "Siap Bergabung dengan Kami?", "subtitle": "Daftarkan diri Anda sekarang dan jadilah bagian dari komunitas pembelajar kami.", "button1_text": "Daftar Sekarang", "button1_link": "/daftar", "button2_text": "Tanya Kami", "button2_link": "/kontak"}'::jsonb,
    stats JSONB DEFAULT '[{"id": "1", "label": "Kelas Ditawarkan", "value": "15+", "icon": "GraduationCap"}, {"id": "2", "label": "Fakultas & Staf", "value": "45+", "icon": "Users"}, {"id": "3", "label": "Siswa Lulus", "value": "1,200+", "icon": "UserCheck"}, {"id": "4", "label": "Penghargaan", "value": "50+", "icon": "Trophy"}]'::jsonb,
    section_settings JSONB DEFAULT '{"gallery": {"title": "Galeri Kami", "subtitle": "Momen Berharga di Sekolah"}, "achievements": {"title": "Prestasi Kami", "subtitle": "Mengakui keunggulan di seluruh komunitas kami, dari penghargaan institusional hingga kemenangan individu."}, "blog": {"title": "Pembaruan", "subtitle": "Terbaru dari Blog"}, "teachers": {"title": "Tim Kami", "subtitle": "Kenali Fakultas Kami yang Berdedikasi"}, "extracurricular": {"title": "Ekstrakurikuler", "subtitle": "Kegiatan Sekolah"}}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 2. TABEL PROFIL (Terhubung dengan Supabase Auth & School)
-- ==========================================
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    school_id UUID REFERENCES public.school_profile(id) ON DELETE SET NULL,
    full_name TEXT,
    email TEXT,
    role TEXT DEFAULT 'school_admin', -- 'super_admin', 'school_admin'
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fungsi untuk membuat profil otomatis saat user mendaftar di Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role, school_id)
  VALUES (
    NEW.id, 
    NEW.raw_user_meta_data->>'full_name',
    NEW.email,
    -- Jika email adalah email pemilik (kpbgalimka@gmail.com), jadikan super_admin
    CASE WHEN NEW.email = 'kpbgalimka@gmail.com' THEN 'super_admin' ELSE 'school_admin' END,
    NULL -- Admin baru belum punya sekolah, harus di-assign oleh super_admin
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger untuk menjalankan fungsi di atas
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==========================================
-- 3. TABEL TESTIMONI
-- ==========================================
CREATE TABLE public.testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 4. TABEL NAVIGASI (MENU)
-- ==========================================
CREATE TABLE public.nav_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    path TEXT NOT NULL,
    show_on_home BOOLEAN DEFAULT true,
    parent_id UUID REFERENCES public.nav_items(id) ON DELETE CASCADE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 5. TABEL POSTINGAN (BLOG/BERITA)
-- ==========================================
CREATE TABLE public.posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    category TEXT,
    author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    read_time TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(school_id, slug)
);

-- ==========================================
-- 6. TABEL KOMENTAR
-- ==========================================
CREATE TABLE public.comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    content TEXT NOT NULL,
    status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'spam'
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 7. TABEL GURU & STAF
-- ==========================================
CREATE TABLE public.teachers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    subject TEXT,
    email TEXT,
    phone TEXT,
    image_url TEXT,
    status TEXT DEFAULT 'Aktif',
    bio TEXT,
    office TEXT,
    education JSONB DEFAULT '[]'::jsonb,
    achievements JSONB DEFAULT '[]'::jsonb,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 8. TABEL PRESTASI
-- ==========================================
CREATE TABLE public.achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    achievement_date DATE,
    year TEXT,
    level TEXT, -- cth: Nasional, Internasional, Provinsi
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 9. TABEL GALERI
-- ==========================================
CREATE TABLE public.gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    image_url TEXT NOT NULL,
    category TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 10. TABEL AGENDA / ACARA
-- ==========================================
CREATE TABLE public.agendas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TEXT,
    location TEXT,
    type TEXT, -- cth: Akademik, Umum
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 11. TABEL DOKUMEN / UNDUHAN
-- ==========================================
CREATE TABLE public.documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_size TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 12. TABEL PESAN (KONTAK)
-- ==========================================
CREATE TABLE public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread', -- 'unread', 'read'
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 13. TABEL HALAMAN STATIS
-- ==========================================
CREATE TABLE public.pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES public.school_profile(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(school_id, slug)
);

-- ==========================================
-- PENGATURAN KEAMANAN (ROW LEVEL SECURITY / RLS)
-- ==========================================

-- Aktifkan RLS di semua tabel
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nav_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agendas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;

-- Buat Kebijakan (Policy): Publik bisa Membaca (SELECT), Admin/Auth bisa Menulis (INSERT/UPDATE/DELETE)

-- School Profile
CREATE POLICY "Profil sekolah dapat dilihat semua orang" ON public.school_profile FOR SELECT USING (true);
CREATE POLICY "Super Admin & Admin Sekolah dapat mengelola profil sekolah" ON public.school_profile FOR ALL USING (
    EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE profiles.id = auth.uid() 
        AND (profiles.role = 'super_admin' OR (profiles.role = 'school_admin' AND profiles.school_id = school_profile.id))
    )
);

-- Profiles
CREATE POLICY "Profil publik dapat dilihat semua orang" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Pengguna dapat mengubah profil sendiri atau Super Admin" ON public.profiles FOR UPDATE USING (
    id = auth.uid() OR 
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'super_admin')
);

-- Testimonials
CREATE POLICY "Testimoni dapat dilihat semua orang" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola testimoni" ON public.testimonials FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = testimonials.school_id)
);

-- Nav Items
CREATE POLICY "Navigasi dapat dilihat semua orang" ON public.nav_items FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola navigasi" ON public.nav_items FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = nav_items.school_id)
);

-- Posts
CREATE POLICY "Postingan dapat dilihat semua orang" ON public.posts FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola postingan" ON public.posts FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = posts.school_id)
);

-- Comments
CREATE POLICY "Komentar dapat dilihat semua orang" ON public.comments FOR SELECT USING (true);
CREATE POLICY "Publik dapat mengirim komentar" ON public.comments FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin dapat mengelola komentar" ON public.comments FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = comments.school_id)
);

-- Teachers
CREATE POLICY "Guru dapat dilihat semua orang" ON public.teachers FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola guru" ON public.teachers FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = teachers.school_id)
);

-- Achievements
CREATE POLICY "Prestasi dapat dilihat semua orang" ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola prestasi" ON public.achievements FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = achievements.school_id)
);

-- Gallery
CREATE POLICY "Galeri dapat dilihat semua orang" ON public.gallery FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola galeri" ON public.gallery FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = gallery.school_id)
);

-- Agendas
CREATE POLICY "Agenda dapat dilihat semua orang" ON public.agendas FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola agenda" ON public.agendas FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = agendas.school_id)
);

-- Documents
CREATE POLICY "Dokumen dapat dilihat semua orang" ON public.documents FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola dokumen" ON public.documents FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = documents.school_id)
);

-- Messages
CREATE POLICY "Publik dapat mengirim pesan" ON public.messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin dapat mengelola pesan" ON public.messages FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = messages.school_id)
);

-- Pages
CREATE POLICY "Halaman dapat dilihat semua orang" ON public.pages FOR SELECT USING (true);
CREATE POLICY "Admin dapat mengelola halaman" ON public.pages FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'school_admin' AND profiles.school_id = pages.school_id)
);

-- ==========================================
-- DATA AWAL (SEED DATA)
-- ==========================================

-- 1. Buat Sekolah Default
INSERT INTO public.school_profile (id, name, domain, theme_color, secondary_color, address, phone, email, principal_name, principal_message, vision, mission, admin_email, admin_password)
VALUES (
    '11111111-1111-1111-1111-111111111111', -- UUID statis untuk kemudahan relasi seed data
    'Sekolah Kami', 
    'localhost',
    '#3b82f6',
    '#fbbf24',
    'Jl. Pendidikan No. 123, Kota Pelajar, 40123', 
    '+62 812 3456 7890', 
    'info@sekolah.edu',
    'Dr. Budi Santoso, M.Pd.',
    'Selamat datang di Sekolah Kami. Kami berdedikasi untuk membina lingkungan yang mendukung dan menantang di mana setiap anak dapat menemukan potensi unik mereka.',
    'Menjadi lembaga pendidikan unggulan yang menghasilkan lulusan berkarakter, cerdas, dan inovatif.',
    'Menyelenggarakan pendidikan berkualitas, mengembangkan potensi siswa secara holistik, dan menanamkan nilai-nilai moral.',
    'smpn6@gmail.com',
    'admin123'
);

-- 2. Buat Halaman Default untuk Sekolah Default
INSERT INTO public.pages (school_id, title, slug, content)
VALUES 
('11111111-1111-1111-1111-111111111111', 'Sejarah', 'sejarah', '<p>Didirikan dengan komitmen terhadap pendidikan berkualitas, sekolah ini telah berkembang dari sekolah komunitas kecil menjadi institusi pendidikan utama.</p>'),
('11111111-1111-1111-1111-111111111111', 'Makna Logo Sekolah', 'makna-logo-sekolah', '<p>Logo sekolah kami melambangkan dedikasi terhadap ilmu pengetahuan dan karakter.</p>');
