import { create } from 'zustand';

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read';
  created_at: string;
}

interface MessageState {
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'status' | 'created_at'>) => void;
  markAsRead: (id: string) => void;
  deleteMessage: (id: string) => void;
}

export const useMessageStore = create<MessageState>((set) => ({
  messages: [
    {
      id: '1',
      name: 'Budi Santoso',
      email: 'budi@example.com',
      subject: 'Pertanyaan Pendaftaran',
      message: 'Halo, saya ingin bertanya tentang syarat pendaftaran untuk tahun ajaran baru. Apakah ada brosur yang bisa dikirimkan?',
      status: 'unread',
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    },
    {
      id: '2',
      name: 'Siti Aminah',
      email: 'siti@example.com',
      subject: 'Kerjasama Ekstrakurikuler',
      message: 'Selamat siang, kami dari klub robotika lokal ingin menawarkan kerjasama untuk kegiatan ekstrakurikuler di sekolah ini.',
      status: 'read',
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    }
  ],
  addMessage: (message) => set((state) => ({
    messages: [
      {
        ...message,
        id: Math.random().toString(36).substring(2, 9),
        status: 'unread',
        created_at: new Date().toISOString(),
      },
      ...state.messages
    ]
  })),
  markAsRead: (id) => set((state) => ({
    messages: state.messages.map(msg => 
      msg.id === id ? { ...msg, status: 'read' } : msg
    )
  })),
  deleteMessage: (id) => set((state) => ({
    messages: state.messages.filter(msg => msg.id !== id)
  }))
}));
