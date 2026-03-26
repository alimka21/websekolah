import React from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { useTeacherStore } from '../../store/teacherStore';
import { Link } from 'react-router-dom';

export default function Teachers() {
  const { school } = useSchoolStore();
  const { getTeachersBySchoolId } = useTeacherStore();
  const teachers = getTeachersBySchoolId(school?.id);

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Direktori Guru & Staf</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Kenali para pendidik dan staf berdedikasi yang membimbing siswa-siswi {school?.name} setiap hari.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-md transition-all duration-300">
              <Link to={`/teachers/${teacher.id}`} className="block relative overflow-hidden">
                <img 
                  src={teacher.imageUrl || `https://picsum.photos/seed/${school?.id}-teacher-${i}/400/500`} 
                  alt={teacher.name} 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <span className="text-white font-medium px-4 py-2 bg-primary/90 backdrop-blur-sm rounded-full text-sm">
                    Lihat Profil
                  </span>
                </div>
              </Link>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-slate-900 mb-1">{teacher.name}</h3>
                <p className="text-accent font-medium text-sm mb-2">{teacher.role}</p>
                <p className="text-slate-500 text-sm mb-4">{teacher.subject}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
