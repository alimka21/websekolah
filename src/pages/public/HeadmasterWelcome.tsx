import React from 'react';
import { useSchoolStore } from '../../store/schoolStore';

export default function HeadmasterWelcome() {
  const { school } = useSchoolStore();

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sambutan Kepala Sekolah</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Pesan hangat dari pimpinan {school?.name || 'Sekolah Kami'}.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
          <div className="prose prose-lg prose-slate max-w-none">
            <img 
              src={`https://picsum.photos/seed/${school?.id}-principal/600/800`} 
              alt="Dr. Budi Santoso, M.Pd." 
              className="w-64 md:w-80 h-auto rounded-2xl object-cover shadow-lg float-left mr-8 mb-6 mt-2"
              referrerPolicy="no-referrer"
            />
            
            <h3 className="text-3xl font-bold text-slate-900 mt-0 mb-1">Dr. Budi Santoso, M.Pd.</h3>
            <p className="text-primary font-medium text-lg mt-0 mb-4">Kepala Sekolah</p>
            
            <p className="text-xl text-slate-700 leading-relaxed font-medium italic mb-6 mt-0">
              "Selamat datang di {school?.name || 'Sekolah Kami'}. Kami berdedikasi untuk membina lingkungan yang mendukung dan menantang di mana setiap anak dapat menemukan potensi unik mereka."
            </p>
            <p>
              Pendidikan adalah fondasi bagi masa depan yang cerah. Di {school?.name || 'Sekolah Kami'}, kami percaya bahwa setiap siswa memiliki bakat dan kemampuan yang luar biasa. Tugas kami sebagai pendidik adalah untuk memfasilitasi, membimbing, dan menginspirasi mereka agar dapat mencapai potensi maksimal tersebut.
            </p>
            <p>
              Kami tidak hanya berfokus pada keunggulan akademik, tetapi juga pada pembentukan karakter, empati, dan keterampilan sosial yang sangat dibutuhkan di era globalisasi ini. Melalui kurikulum yang inovatif dan berbagai kegiatan ekstrakurikuler, kami berusaha menciptakan pengalaman belajar yang menyeluruh dan bermakna.
            </p>
            <p>
              Kerja sama antara sekolah, orang tua, dan masyarakat adalah kunci keberhasilan pendidikan anak-anak kita. Oleh karena itu, kami selalu membuka pintu untuk komunikasi dan kolaborasi yang erat demi kemajuan bersama.
            </p>
            <p>
              Mari bersama-seama kita wujudkan generasi penerus bangsa yang cerdas, berintegritas, dan siap menghadapi tantangan masa depan.
            </p>
            <p className="font-bold mt-8">
              Hormat kami,<br />
              Dr. Budi Santoso, M.Pd.
            </p>
            <div className="clear-both"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
