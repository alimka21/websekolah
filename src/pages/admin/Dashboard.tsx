import { useEffect, useState } from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { useAuthStore } from '../../store/authStore';
import { Users, FileText, Calendar, Image as ImageIcon, Building2, UserCog } from 'lucide-react';
import { schoolService } from '../../services/schoolService';
import { useUserStore } from '../../store/userStore';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { useBlogStore } from '../../store/blogStore';
import { useTeacherStore } from '../../store/teacherStore';
import { useAgendaStore } from '../../store/agendaStore';
import { useGalleryStore } from '../../store/galleryStore';

export default function Dashboard() {
  const { school } = useSchoolStore();
  const { role, schoolId } = useAuthStore();
  const { users, fetchUsers } = useUserStore();
  const [totalSchools, setTotalSchools] = useState(0);

  const { getPostsBySchoolId } = useBlogStore();
  const { getTeachersBySchoolId } = useTeacherStore();
  const { getAgendasBySchoolId } = useAgendaStore();
  const { getImagesBySchoolId } = useGalleryStore();

  useEffect(() => {
    if (role === 'super_admin') {
      const fetchInitialData = async () => {
        const schools = await schoolService.getAllSchools();
        setTotalSchools(schools.length);
        await fetchUsers();
      };
      
      fetchInitialData();

      if (isSupabaseConfigured()) {
        const schoolsSubscription = supabase
          .channel('public:school_profile')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'school_profile' }, () => {
            schoolService.getAllSchools().then(schools => setTotalSchools(schools.length));
          })
          .subscribe();

        const usersSubscription = supabase
          .channel('public:profiles')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => {
            fetchUsers();
          })
          .subscribe();

        return () => {
          supabase.removeChannel(schoolsSubscription);
          supabase.removeChannel(usersSubscription);
        };
      }
    }
  }, [role, fetchUsers]);

  const adminStats = [
    { name: 'Total Posts', stat: getPostsBySchoolId(schoolId).length.toString(), icon: FileText, change: 'Real-time', changeType: 'increase' },
    { name: 'Teachers', stat: getTeachersBySchoolId(schoolId).length.toString(), icon: Users, change: 'Real-time', changeType: 'increase' },
    { name: 'Announcements', stat: getAgendasBySchoolId(schoolId).length.toString(), icon: Calendar, change: 'Real-time', changeType: 'increase' },
    { name: 'Gallery Images', stat: getImagesBySchoolId(schoolId).length.toString(), icon: ImageIcon, change: 'Real-time', changeType: 'increase' },
  ];

  const superAdminStats = [
    { name: 'Total Sekolah', stat: totalSchools.toString(), icon: Building2, change: 'Real-time', changeType: 'increase' },
    { name: 'Total Admin', stat: users.filter(u => u.role === 'school_admin').length.toString(), icon: UserCog, change: 'Real-time', changeType: 'increase' },
    { name: 'Total Pengguna', stat: users.length.toString(), icon: Users, change: 'Real-time', changeType: 'increase' },
  ];

  const stats = role === 'super_admin' ? superAdminStats : adminStats;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Welcome back, {role === 'super_admin' ? 'Super Admin' : 'Admin'}</h2>
        <p className="text-gray-600">
          {role === 'super_admin' 
            ? 'Berikut adalah ringkasan sistem multi-tenant Anda hari ini.' 
            : `Here's what's happening at ${school?.name} today.`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((item) => (
          <div key={item.name} className="relative bg-white p-6 shadow-sm rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-[var(--theme-color,#3b82f6)]/10 rounded-xl p-3">
                <item.icon className="h-6 w-6 text-[var(--theme-color,#3b82f6)]" aria-hidden="true" />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                item.changeType === 'increase' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}>
                {item.change}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">{item.name}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{item.stat}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Aktivitas Terbaru</h3>
          <button className="text-sm font-medium text-[var(--theme-color,#3b82f6)] hover:underline">Lihat Semua</button>
        </div>
        <div className="p-6">
          <div className="flow-root">
            <ul role="list" className="-mb-8">
              {(role === 'super_admin' ? [
                { content: 'Menambahkan sekolah baru', target: 'SMA Negeri 1', date: '2 jam yang lalu' },
                { content: 'Menambahkan admin baru', target: 'Budi Santoso', date: '4 jam yang lalu' },
                { content: 'Memperbarui sistem', target: 'v1.2.0', date: 'Kemarin' },
              ] : [
                { content: 'Published a new post', target: 'Annual Science Fair', date: '2 hours ago' },
                { content: 'Added a new teacher', target: 'Mr. John Doe', date: '4 hours ago' },
                { content: 'Uploaded 5 images to', target: 'Sports Day Gallery', date: 'Yesterday' },
                { content: 'Updated school profile', target: 'Vision & Mission', date: '2 days ago' },
              ]).map((event, eventIdx, arr) => (
                <li key={eventIdx}>
                  <div className="relative pb-8">
                    {eventIdx !== arr.length - 1 ? (
                      <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-100" aria-hidden="true" />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center ring-8 ring-white">
                          <div className="h-2 w-2 rounded-full bg-[var(--theme-color,#3b82f6)]" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-gray-600">
                            {event.content} <span className="font-semibold text-gray-900">{event.target}</span>
                          </p>
                        </div>
                        <div className="text-right text-xs whitespace-nowrap text-gray-400">
                          <time dateTime={event.date}>{event.date}</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
