import React, { useState, useMemo } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { useAchievementStore } from '../../store/achievementStore';
import { Filter } from 'lucide-react';

export default function Prestasi() {
  const { school } = useSchoolStore();
  const { getAchievementsBySchoolId } = useAchievementStore();
  const achievements = getAchievementsBySchoolId(school?.id);
  const [selectedYear, setSelectedYear] = useState<string>('Semua');

  const years = ['Semua', ...Array.from(new Set(achievements.map(a => a.year))).sort((a, b) => b.localeCompare(a))];

  const filteredAchievements = useMemo(() => {
    if (selectedYear === 'Semua') return achievements;
    return achievements.filter(a => a.year === selectedYear);
  }, [selectedYear, achievements]);

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Prestasi Sekolah</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Kebanggaan dan pencapaian gemilang siswa-siswi {school?.name} di berbagai bidang.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Filter Section */}
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <Filter className="w-5 h-5 text-primary" />
            <span>Filter Berdasarkan Tahun:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedYear === year 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <th className="py-4 px-6 font-semibold">Tahun</th>
                  <th className="py-4 px-6 font-semibold">Kategori</th>
                  <th className="py-4 px-6 font-semibold">Prestasi</th>
                  <th className="py-4 px-6 font-semibold">Deskripsi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAchievements.length > 0 ? (
                  filteredAchievements.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {item.year}
                        </span>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                          {item.category || 'Umum'}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-medium text-slate-900">{item.title}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-600 text-sm">
                        {item.desc}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-500">
                      Tidak ada prestasi yang ditemukan untuk tahun ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
