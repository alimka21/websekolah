import { create } from 'zustand';

export interface NavItem {
  id: string;
  name: string;
  path: string;
  showOnHome: boolean;
  subItems?: NavItem[];
}

interface NavbarState {
  navItems: NavItem[];
  setNavItems: (items: NavItem[]) => void;
  updateNavItem: (id: string, item: Partial<NavItem>) => void;
  addNavItem: (item: NavItem, parentId?: string) => void;
  removeNavItem: (id: string, parentId?: string) => void;
}

export const useNavbarStore = create<NavbarState>((set) => ({
  navItems: [
    { id: '1', name: 'Beranda', path: '/', showOnHome: true },
    { 
      id: '2', 
      name: 'Profil', 
      path: '/#profil', 
      showOnHome: true,
      subItems: [
        { id: '2-1', name: 'Sejarah', path: '/profile#sejarah', showOnHome: true },
        { id: '2-2', name: 'Makna Logo Sekolah', path: '/profile#logo', showOnHome: true },
        { id: '2-3', name: 'Program Kerja', path: '/profile#program', showOnHome: true },
      ]
    },
    { id: '3', name: 'Guru', path: '/#guru', showOnHome: true },
    { id: '4', name: 'Akademik', path: '/#akademik', showOnHome: true },
    { id: '5', name: 'Berita', path: '/#berita', showOnHome: true },
    { id: '6', name: 'Kontak', path: '/#kontak', showOnHome: true },
  ],
  setNavItems: (items) => set({ navItems: items }),
  updateNavItem: (id, updatedItem) => set((state) => {
    const updateRecursive = (items: NavItem[]): NavItem[] => {
      return items.map(item => {
        if (item.id === id) {
          return { ...item, ...updatedItem };
        }
        if (item.subItems) {
          return { ...item, subItems: updateRecursive(item.subItems) };
        }
        return item;
      });
    };
    return { navItems: updateRecursive(state.navItems) };
  }),
  addNavItem: (newItem, parentId) => set((state) => {
    if (!parentId) {
      return { navItems: [...state.navItems, newItem] };
    }
    const addRecursive = (items: NavItem[]): NavItem[] => {
      return items.map(item => {
        if (item.id === parentId) {
          return { ...item, subItems: [...(item.subItems || []), newItem] };
        }
        if (item.subItems) {
          return { ...item, subItems: addRecursive(item.subItems) };
        }
        return item;
      });
    };
    return { navItems: addRecursive(state.navItems) };
  }),
  removeNavItem: (id, parentId) => set((state) => {
    if (!parentId) {
      return { navItems: state.navItems.filter(item => item.id !== id) };
    }
    const removeRecursive = (items: NavItem[]): NavItem[] => {
      return items.map(item => {
        if (item.id === parentId && item.subItems) {
          return { ...item, subItems: item.subItems.filter(sub => sub.id !== id) };
        }
        if (item.subItems) {
          return { ...item, subItems: removeRecursive(item.subItems) };
        }
        return item;
      });
    };
    return { navItems: removeRecursive(state.navItems) };
  })
}));
