import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSchoolStore } from '../../store/schoolStore';
import { useTeacherStore } from '../../store/teacherStore';
import { ArrowLeft, Mail, Phone, MapPin, BookOpen, Award, Calendar } from 'lucide-react';

export default function TeacherDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { school } = useSchoolStore();
  const { getTeachersBySchoolId } = useTeacherStore();

  const teachers = getTeachersBySchoolId(school?.id);
  const teacher = teachers.find(t => t.id === parseInt(id || '', 10));

  useEffect(() => {
    if (!teacher) {
      navigate('/teachers');
    }
  }, [teacher, navigate]);

  if (!teacher) return null;

  return (
    <div className="bg-surface-light min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/teachers" className="inline-flex items-center text-slate-500 hover:text-primary mb-8 transition-colors font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali ke Direktori
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Sidebar / Photo */}
            <div className="bg-slate-50 p-8 md:border-r border-slate-100 flex flex-col items-center">
              <div className="w-full max-w-[240px] aspect-[3/4] mb-6 relative group">
                <img 
                  src={teacher.imageUrl || `https://picsum.photos/seed/${school?.id}-teacher-${id}/400/533`} 
                  alt={teacher.name} 
                  className="w-full h-full rounded-2xl object-cover border-4 border-white shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-black/5"></div>
              </div>
              <div className="text-center w-full">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">{teacher.name}</h1>
                <p className="text-accent font-semibold mb-1">{teacher.role}</p>
                <p className="text-slate-500 text-sm mb-8">{teacher.subject}</p>
              </div>

              <div className="w-full space-y-4 text-left">
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Email</p>
                    <a href={`mailto:${teacher.email}`} className="text-sm text-slate-700 hover:text-primary">{teacher.email}</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Telepon</p>
                    <p className="text-sm text-slate-700">{teacher.phone}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Ruangan</p>
                    <p className="text-sm text-slate-700">{teacher.office}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="p-8 md:p-12 md:col-span-2">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <BookOpen className="w-5 h-5 text-primary mr-2" />
                Biografi
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                {teacher.bio || 'Belum ada biografi.'}
              </p>

              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Award className="w-5 h-5 text-primary mr-2" />
                Riwayat Pendidikan
              </h2>
              <ul className="space-y-3 mb-8">
                {teacher.education && teacher.education.length > 0 ? teacher.education.map((edu, i) => (
                  <li key={i} className="flex items-start">
                    <span className="w-2 h-2 rounded-full bg-accent mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-slate-600">{edu}</span>
                  </li>
                )) : <li className="text-slate-500">Belum ada data pendidikan.</li>}
              </ul>

              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 text-primary mr-2" />
                Penghargaan & Prestasi
              </h2>
              <ul className="space-y-3">
                {teacher.achievements && teacher.achievements.length > 0 ? teacher.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start">
                    <span className="w-2 h-2 rounded-full bg-accent mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-slate-600">{ach}</span>
                  </li>
                )) : <li className="text-slate-500">Belum ada data penghargaan.</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
