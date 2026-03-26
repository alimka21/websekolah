import React from 'react';
import { useAgendaStore } from '../../store/agendaStore';
import { useSchoolStore } from '../../store/schoolStore';
import { Bell, Calendar, Clock, MapPin } from 'lucide-react';

export default function Announcements() {
  const { school } = useSchoolStore();
  const { getAgendasBySchoolId } = useAgendaStore();
  const agendas = getAgendasBySchoolId(school?.id);

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Pengumuman</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Informasi resmi dan pemberitahuan penting dari pihak sekolah.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-6">
          {agendas.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6">
              <div className="md:w-48 flex-shrink-0">
                <div className="flex items-center text-slate-500 text-sm font-medium mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  {item.date} {item.month}
                </div>
                <div className="flex items-center text-slate-500 text-sm font-medium mb-2">
                  <Clock className="w-4 h-4 mr-2" />
                  {item.time}
                </div>
                <div className="flex items-center text-slate-500 text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  {item.location}
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  item.type === 'Akademik' ? 'bg-blue-100 text-blue-800' :
                  item.type === 'Acara Spesial' ? 'bg-purple-100 text-purple-800' :
                  'bg-emerald-100 text-emerald-800'
                }`}>
                  {item.type}
                </span>
              </div>
              <div className="flex-grow">
                <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-start">
                  <Bell className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" />
                  {item.title}
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
