import React, { useState } from 'react';
import { useNavbarStore, NavItem } from '../../store/navbarStore';
import { usePageStore } from '../../store/pageStore';
import { Edit, Save, X, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import ConfirmModal from '../../components/ui/ConfirmModal';

export default function NavbarAdmin() {
  const { navItems, updateNavItem, addNavItem, removeNavItem } = useNavbarStore();
  const { pages } = usePageStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<NavItem>>({});
  const [addingToId, setAddingToId] = useState<string | null>(null);
  const [newSubItem, setNewSubItem] = useState({ name: '', path: '' });
  const [deleteData, setDeleteData] = useState<{ id: string, parentId?: string } | null>(null);

  const handleEdit = (item: NavItem) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      path: item.path,
      showOnHome: item.showOnHome
    });
  };

  const handleSave = (id: string) => {
    updateNavItem(id, formData);
    setEditingId(null);
  };

  const handleToggleVisibility = (item: NavItem) => {
    updateNavItem(item.id, { showOnHome: !item.showOnHome });
  };

  const handleAddSubItem = (parentId: string) => {
    if (newSubItem.name && newSubItem.path) {
      addNavItem({
        id: Date.now().toString(),
        name: newSubItem.name,
        path: newSubItem.path,
        showOnHome: true
      }, parentId);
      setAddingToId(null);
      setNewSubItem({ name: '', path: '' });
    }
  };

  const handleDelete = (id: string, parentId?: string) => {
    setDeleteData({ id, parentId });
  };

  const confirmDelete = () => {
    if (deleteData) {
      removeNavItem(deleteData.id, deleteData.parentId);
      setDeleteData(null);
    }
  };

  const renderNavItems = (items: NavItem[], level = 0, parentId?: string) => {
    return items.map((item) => (
      <React.Fragment key={item.id}>
        <tr className="hover:bg-slate-50 border-b border-slate-100">
          <td className="p-4">
            <div className="flex items-center gap-2" style={{ paddingLeft: `${level * 2}rem` }}>
              {level > 0 && <span className="text-slate-300">└─</span>}
              {editingId === item.id ? (
                <input 
                  type="text" 
                  value={formData.name || ''} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="p-1 border border-slate-300 rounded focus:ring-primary focus:border-primary text-sm"
                />
              ) : (
                <span className="font-medium text-slate-900">{item.name}</span>
              )}
            </div>
          </td>
          <td className="p-4 text-slate-600">
            {editingId === item.id ? (
              <div className="space-y-2">
                <input 
                  type="text" 
                  value={formData.path || ''} 
                  onChange={(e) => setFormData({...formData, path: e.target.value})}
                  className="p-1 border border-slate-300 rounded focus:ring-primary focus:border-primary text-sm w-full"
                  placeholder="Path (misal: /profil)"
                />
                <select 
                  className="w-full p-1 border border-slate-300 rounded text-xs bg-slate-50"
                  onChange={(e) => setFormData({...formData, path: e.target.value})}
                  value={formData.path || ''}
                >
                  <option value="">-- Pilih dari Halaman Kustom --</option>
                  {pages.map(page => (
                    <option key={page.id} value={`/page/${page.slug}`}>
                      Halaman: {page.title}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">{item.path}</span>
            )}
          </td>
          <td className="p-4 text-center">
            <button 
              onClick={() => handleToggleVisibility(item)}
              className={`p-2 rounded-lg transition-colors ${item.showOnHome ? 'text-green-600 hover:bg-green-50' : 'text-slate-400 hover:bg-slate-100'}`}
              title={item.showOnHome ? "Tampil di Beranda" : "Sembunyi di Beranda"}
            >
              {item.showOnHome ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </td>
          <td className="p-4 text-right">
            {editingId === item.id ? (
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => handleSave(item.id)}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setEditingId(null)}
                  className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex justify-end gap-2">
                {level === 0 && (
                  <button 
                    onClick={() => setAddingToId(item.id)}
                    className="p-2 text-primary hover:bg-blue-50 rounded-lg transition-colors"
                    title="Tambah Sub-Menu"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                )}
                <button 
                  onClick={() => handleEdit(item)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                {level > 0 && (
                  <button 
                    onClick={() => handleDelete(item.id, parentId)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </td>
        </tr>
        
        {/* Form to add new sub-item */}
        {addingToId === item.id && (
          <tr className="bg-blue-50/50 border-b border-slate-100">
            <td className="p-4">
              <div className="flex items-center gap-2" style={{ paddingLeft: `${(level + 1) * 2}rem` }}>
                <span className="text-slate-300">└─</span>
                <input 
                  type="text" 
                  placeholder="Nama Sub-Menu"
                  value={newSubItem.name} 
                  onChange={(e) => setNewSubItem({...newSubItem, name: e.target.value})}
                  className="p-1 border border-slate-300 rounded focus:ring-primary focus:border-primary text-sm"
                />
              </div>
            </td>
            <td className="p-4">
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Path (misal: /profil/sejarah)"
                  value={newSubItem.path} 
                  onChange={(e) => setNewSubItem({...newSubItem, path: e.target.value})}
                  className="p-1 border border-slate-300 rounded focus:ring-primary focus:border-primary text-sm w-full"
                />
                <select 
                  className="w-full p-1 border border-slate-300 rounded text-xs bg-white"
                  onChange={(e) => setNewSubItem({...newSubItem, path: e.target.value})}
                  value={newSubItem.path}
                >
                  <option value="">-- Pilih dari Halaman Kustom --</option>
                  {pages.map(page => (
                    <option key={page.id} value={`/page/${page.slug}`}>
                      Halaman: {page.title}
                    </option>
                  ))}
                </select>
              </div>
            </td>
            <td className="p-4"></td>
            <td className="p-4 text-right">
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => handleAddSubItem(item.id)}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => {
                    setAddingToId(null);
                    setNewSubItem({ name: '', path: '' });
                  }}
                  className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        )}
        
        {item.subItems && renderNavItems(item.subItems, level + 1, item.id)}
      </React.Fragment>
    ));
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMainItem, setNewMainItem] = useState({ name: '', path: '' });

  const handleAddMainItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMainItem.name && newMainItem.path) {
      addNavItem({
        id: Date.now().toString(),
        name: newMainItem.name,
        path: newMainItem.path,
        showOnHome: true
      });
      setIsModalOpen(false);
      setNewMainItem({ name: '', path: '' });
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Navigasi</h1>
          <p className="text-slate-500 mt-1">Atur menu navigasi dan visibilitasnya di halaman utama.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Menu Utama
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-4 font-semibold text-slate-700 w-1/3">Nama Menu</th>
              <th className="p-4 font-semibold text-slate-700 w-1/3">Path / Tautan</th>
              <th className="p-4 font-semibold text-slate-700 text-center">Tampil di Beranda</th>
              <th className="p-4 font-semibold text-slate-700 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {renderNavItems(navItems)}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Tambah Menu Utama</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddMainItem} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Menu</label>
                <input type="text" required value={newMainItem.name} onChange={(e) => setNewMainItem({...newMainItem, name: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Path / Tautan</label>
                <input type="text" required placeholder="/contoh-path" value={newMainItem.path} onChange={(e) => setNewMainItem({...newMainItem, path: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Batal</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Save className="w-4 h-4" /> Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteData !== null}
        title="Hapus Menu Navigasi"
        message="Apakah Anda yakin ingin menghapus menu navigasi ini? Tindakan ini tidak dapat dibatalkan."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteData(null)}
      />
    </div>
  );
}
