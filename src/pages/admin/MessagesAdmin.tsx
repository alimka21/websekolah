import React, { useState } from 'react';
import { useMessageStore } from '../../store/messageStore';
import { Mail, MailOpen, Trash2, Search, Calendar } from 'lucide-react';
import { confirmDialog, toast } from '../../utils/swal';

export default function MessagesAdmin() {
  const { messages, markAsRead, deleteMessage } = useMessageStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filteredMessages = messages.filter(msg => {
    const matchesSearch = 
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    return matchesSearch && msg.status === filter;
  });

  const handleDelete = async (id: string) => {
    const result = await confirmDialog(
      'Hapus Pesan',
      'Apakah Anda yakin ingin menghapus pesan ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteMessage(id);
      toast.fire({
        icon: 'success',
        title: 'Pesan Berhasil Dihapus'
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Pesan Pengunjung</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari pesan..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'unread' | 'read')}
            className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white"
          >
            <option value="all">Semua Pesan</option>
            <option value="unread">Belum Dibaca</option>
            <option value="read">Sudah Dibaca</option>
          </select>
        </div>

        <div className="divide-y divide-slate-200">
          {filteredMessages.length > 0 ? (
            filteredMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`p-6 transition-colors ${msg.status === 'unread' ? 'bg-blue-50/50' : 'bg-white hover:bg-slate-50'}`}
              >
                <div className="flex flex-col md:flex-row gap-4 justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {msg.status === 'unread' ? (
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      ) : null}
                      <h3 className={`text-lg ${msg.status === 'unread' ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                        {msg.subject}
                      </h3>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-4">
                      <div className="flex items-center">
                        <span className="font-medium text-slate-700 mr-1">{msg.name}</span>
                        &lt;{msg.email}&gt;
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(msg.created_at).toLocaleString('id-ID', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                    
                    <p className="text-slate-600 whitespace-pre-line bg-slate-50 p-4 rounded-lg border border-slate-100">
                      {msg.message}
                    </p>
                  </div>
                  
                  <div className="flex flex-row md:flex-col gap-2 justify-end md:justify-start">
                    {msg.status === 'unread' && (
                      <button 
                        onClick={() => markAsRead(msg.id)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors flex items-center justify-center"
                        title="Tandai sudah dibaca"
                      >
                        <MailOpen className="w-5 h-5" />
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(msg.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors flex items-center justify-center"
                      title="Hapus pesan"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-lg font-medium text-slate-900 mb-1">Tidak ada pesan</p>
              <p>Belum ada pesan yang sesuai dengan kriteria pencarian Anda.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal removed as we use Swal */}
    </div>
  );
}
