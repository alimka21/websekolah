import React, { useState } from 'react';
import { useDocumentStore, Document } from '../../store/documentStore';
import { useSchoolStore } from '../../store/schoolStore';
import { FileText, Search, Download, Eye, ArrowLeft, FolderOpen, Globe, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AllDocuments() {
  const { school } = useSchoolStore();
  const { getDocumentsBySchoolId } = useDocumentStore();
  const documents = getDocumentsBySchoolId(school?.id);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  const filteredDocuments = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-4 font-medium">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Pusat Dokumen & Surat Edaran</h1>
              <p className="text-slate-500 mt-1">Akses semua dokumen resmi, surat edaran, dan panduan sekolah.</p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari dokumen..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-5 font-bold text-sm uppercase tracking-wider">Nama Dokumen</th>
                  <th className="p-5 font-bold text-sm uppercase tracking-wider">Tanggal</th>
                  <th className="p-5 font-bold text-sm uppercase tracking-wider">Ukuran / Tipe</th>
                  <th className="p-5 font-bold text-sm uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${doc.type === 'pdf' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                          <FileText className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-slate-900 group-hover:text-primary transition-colors">{doc.title}</span>
                      </div>
                    </td>
                    <td className="p-5 text-slate-600 font-medium">{doc.date}</td>
                    <td className="p-5">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase">
                        {doc.type === 'pdf' ? doc.size : 'Link'}
                      </span>
                    </td>
                    <td className="p-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => setSelectedDocument(doc)}
                          className="p-2 text-primary hover:bg-blue-50 rounded-lg transition-colors"
                          title="Pratinjau"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <a 
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Buka / Unduh"
                        >
                          <Download className="w-5 h-5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredDocuments.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-20 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-400">
                        <FolderOpen className="w-16 h-16 mb-4 opacity-20" />
                        <p className="text-lg font-medium">Tidak ada dokumen yang ditemukan</p>
                        <p className="text-sm">Coba gunakan kata kunci pencarian yang berbeda.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Document Modal */}
      {selectedDocument && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          onClick={() => setSelectedDocument(null)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${selectedDocument.type === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{selectedDocument.title}</h3>
                  <p className="text-xs text-slate-500">{selectedDocument.type === 'pdf' ? selectedDocument.size : 'External Link'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a 
                  href={selectedDocument.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 hover:text-primary transition-colors"
                  title="Buka di Tab Baru"
                >
                  <Globe className="w-5 h-5" />
                </a>
                <button 
                  onClick={() => setSelectedDocument(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100 overflow-hidden relative">
              {selectedDocument.type === 'pdf' ? (
                <iframe 
                  src={`${selectedDocument.url}#toolbar=0`}
                  className="w-full h-full border-none"
                  title="PDF Preview"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                    <Globe className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Dokumen Eksternal</h4>
                  <p className="text-slate-600 max-w-md mb-8">
                    Dokumen ini berada di layanan eksternal (seperti Google Drive). Klik tombol di bawah untuk membukanya.
                  </p>
                  <a 
                    href={selectedDocument.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all flex items-center gap-2"
                  >
                    <Globe className="w-5 h-5" />
                    Buka Dokumen
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
