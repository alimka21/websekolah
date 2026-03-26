import React from 'react';
import { useSchoolStore } from '../../store/schoolStore';

export default function Profile() {
  const { school } = useSchoolStore();

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Profil Sekolah</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Mengenal lebih dekat sejarah, visi, dan misi {school?.name || 'Sekolah Kami'}.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
          <img 
            src={`https://picsum.photos/seed/${school?.id}-profile/1200/600`} 
            alt="Gedung Sekolah" 
            className="w-full h-64 md:h-96 object-cover rounded-xl mb-10"
            referrerPolicy="no-referrer"
          />
          
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Visi Kami</h2>
            <p className="text-slate-600 leading-relaxed mb-8 whitespace-pre-wrap">
              {school?.vision || 'Menjadi institusi pendidikan terdepan yang memelihara perkembangan holistik, keunggulan akademik, dan karakter kuat pada setiap siswa, mempersiapkan mereka untuk berkembang dalam masyarakat global yang dinamis.'}
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mb-4">Misi Kami</h2>
            <div className="text-slate-600 space-y-2 mb-8 whitespace-pre-wrap">
              {school?.mission || (
                <ul className="list-disc pl-6">
                  <li>Menyediakan kurikulum akademik yang ketat dan menarik.</li>
                  <li>Menumbuhkan lingkungan belajar yang aman, inklusif, dan mendukung.</li>
                  <li>Mendorong pemikiran kritis, kreativitas, dan inovasi.</li>
                  <li>Menanamkan nilai-nilai inti integritas, rasa hormat, dan tanggung jawab.</li>
                  <li>Bermitra dengan orang tua dan masyarakat untuk mendukung kesuksesan siswa.</li>
                </ul>
              )}
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mb-4">Sejarah</h2>
            <p className="text-slate-600 leading-relaxed">
              Didirikan dengan komitmen terhadap pendidikan berkualitas, {school?.name || 'sekolah ini'} telah berkembang dari sekolah komunitas kecil menjadi institusi pendidikan utama. Selama bertahun-tahun, kami terus mengadaptasi metode pengajaran dan fasilitas kami untuk memenuhi kebutuhan siswa yang terus berkembang.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
