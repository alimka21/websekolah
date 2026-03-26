import { create } from 'zustand';

export interface Comment {
  id: string;
  postId: string;
  name: string;
  email: string;
  content: string;
  status: 'pending' | 'approved' | 'spam';
  createdAt: string;
}

interface CommentState {
  comments: Comment[];
  setComments: (comments: Comment[]) => void;
  addComment: (comment: Omit<Comment, 'id' | 'status' | 'createdAt'>) => void;
  updateCommentStatus: (id: string, status: Comment['status']) => void;
  deleteComment: (id: string) => void;
  getCommentsByPost: (postId: string) => Comment[];
}

export const useCommentStore = create<CommentState>((set, get) => ({
  comments: [
    {
      id: '1',
      postId: '1',
      name: 'Budi Santoso',
      email: 'budi@example.com',
      content: 'Artikel yang sangat bermanfaat! Terima kasih atas informasinya.',
      status: 'approved',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: '2',
      postId: '1',
      name: 'Siti Aminah',
      email: 'siti@example.com',
      content: 'Apakah ada informasi lebih lanjut mengenai pendaftaran lomba?',
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
  ],
  setComments: (comments) => set({ comments }),
  addComment: (comment) => set((state) => ({
    comments: [
      {
        ...comment,
        id: Date.now().toString(),
        status: 'pending', // Default to pending for moderation
        createdAt: new Date().toISOString(),
      },
      ...state.comments
    ]
  })),
  updateCommentStatus: (id, status) => set((state) => ({
    comments: state.comments.map(c => c.id === id ? { ...c, status } : c)
  })),
  deleteComment: (id) => set((state) => ({
    comments: state.comments.filter(c => c.id !== id)
  })),
  getCommentsByPost: (postId) => {
    return get().comments.filter(c => c.postId === postId);
  }
}));
