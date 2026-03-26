import { create } from 'zustand';

export interface Document {
  id: string;
  title: string;
  date: string;
  size: string;
  url: string;
  type: 'pdf' | 'link';
  schoolId?: string | null;
}

interface DocumentState {
  documents: Document[];
  addDocument: (doc: Document) => void;
  updateDocument: (id: string, doc: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  getDocumentsBySchoolId: (schoolId: string | null | undefined) => Document[];
}

export const useDocumentStore = create<DocumentState>((set, get) => ({
  documents: [
    { id: '1', title: 'Panduan Penerimaan Siswa Baru 2024', date: '25 Okt 2023', size: '2.4 MB', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', type: 'pdf', schoolId: 'school-1' },
    { id: '2', title: 'Jadwal Ujian Semester 1', date: '22 Okt 2023', size: '1.1 MB', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', type: 'pdf', schoolId: 'school-1' },
    { id: '3', title: 'Tata Tertib Sekolah', date: '15 Sep 2023', size: '5.6 MB', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', type: 'pdf', schoolId: 'school-1' },
    { id: '4', title: 'Surat Edaran Rapat Orang Tua', date: '10 Sep 2023', size: '0.8 MB', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', type: 'pdf', schoolId: 'school-1' },
  ],
  addDocument: (doc) => set((state) => ({ documents: [doc, ...state.documents] })),
  updateDocument: (id, updatedDoc) => set((state) => ({
    documents: state.documents.map(d => d.id === id ? { ...d, ...updatedDoc } : d)
  })),
  deleteDocument: (id) => set((state) => ({
    documents: state.documents.filter(d => d.id !== id)
  })),
  getDocumentsBySchoolId: (schoolId) => {
    if (!schoolId) return get().documents;
    return get().documents.filter(d => d.schoolId === schoolId || !d.schoolId);
  }
}));
