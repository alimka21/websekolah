import { create } from 'zustand';

export interface School {
  id: string;
  domain: string;
  name: string;
  logo_url?: string;
  theme_color?: string;
  secondary_color?: string;
  address?: string;
  phone?: string;
  email?: string;
  admin_email?: string;
  admin_password?: string;
  vision?: string;
  mission?: string;
  footer_description?: string;
  tagline?: string;
  social_links?: {
    whatsapp?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
  features_enabled?: Record<string, boolean>;
  hero_settings?: Record<string, unknown>;
  cta_settings?: Record<string, unknown>;
  sambutan_settings?: Record<string, unknown>;
  popup_settings?: Record<string, unknown>;
  section_settings?: Record<string, unknown>;
  psb_button?: {
    text: string;
    link: string;
    is_active: boolean;
  };
  section_text?: Record<string, string>;
  stats?: Record<string, unknown>[];
  footer_links?: {
    label: string;
    url: string;
  }[];
  created_at?: string;
}

interface SchoolState {
  school: School | null;
  isLoading: boolean;
  error: string | null;
  setSchool: (school: School | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useSchoolStore = create<SchoolState>((set) => ({
  school: null,
  isLoading: false,
  error: null,
  setSchool: (school) => set({ school }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
