import React from 'react';
import { useSchoolStore } from '../../store/schoolStore';
import { useBlogStore } from '../../store/blogStore';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const { school } = useSchoolStore();
  const { getPostsBySchoolId } = useBlogStore();
  const posts = getPostsBySchoolId(school?.id);

  const recentPosts = posts.slice(0, 5);
  const popularPosts = [...posts].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);

  return (
    <div className="bg-surface-light min-h-screen">
      {/* Page Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog & Berita</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Kabar terbaru, artikel menarik, dan pengumuman penting dari {school?.name}.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content - Blog Posts */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post, i) => (
                <article key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
                  <Link to={`/blog/${post.id}`} className="block overflow-hidden">
                    <img 
                      src={post.imageUrl || `https://picsum.photos/seed/${school?.id}-blog-${i}/600/400`} 
                      alt={post.title} 
                      className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                        {post.category}
                      </span>
                      <div className="flex items-center text-slate-400 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 hover:text-primary transition-colors">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </h2>
                    <p className="text-slate-600 mb-6 line-clamp-3 flex-grow" dangerouslySetInnerHTML={{ __html: post.content.replace(/<[^>]*>?/gm, '') }}>
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                      <div className="flex items-center text-slate-500 text-sm font-medium">
                        <User className="w-4 h-4 mr-2" />
                        {post.author}
                      </div>
                      <Link to={`/blog/${post.id}`} className="text-accent hover:text-primary font-medium text-sm flex items-center transition-colors">
                        Baca <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors" disabled>
                  &laquo;
                </button>
                <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-medium shadow-sm">
                  1
                </button>
                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors">
                  2
                </button>
                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors">
                  3
                </button>
                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors">
                  &raquo;
                </button>
              </nav>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            {/* Search */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Cari Artikel</h3>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Kata kunci..." 
                  className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-secondary rounded-full"></span>
                Artikel Populer
              </h3>
              <div className="space-y-6">
                {popularPosts.map((post, i) => (
                  <Link key={i} to={`/blog/${post.id}`} className="flex gap-4 group relative">
                    <div className="absolute -left-2 -top-2 w-6 h-6 bg-secondary text-slate-900 rounded-full flex items-center justify-center text-[10px] font-black z-10 shadow-lg border-2 border-slate-900">
                      {i + 1}
                    </div>
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-slate-700">
                      <img 
                        src={post.imageUrl || `https://picsum.photos/seed/${school?.id}-pop-${i}/200/200`} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-[9px] text-secondary font-bold uppercase tracking-widest mb-1">{post.category}</span>
                      <h4 className="text-sm font-bold text-slate-100 line-clamp-2 group-hover:text-secondary transition-colors leading-snug">
                        {post.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 mt-1">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-6 relative inline-block">
                Artikel Terbaru
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full"></span>
              </h3>
              <div className="space-y-6">
                {recentPosts.map((post, i) => (
                  <Link key={i} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={post.imageUrl || `https://picsum.photos/seed/${school?.id}-blog-${i}/200/200`} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">{post.category}</span>
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h4>
                      <span className="text-[11px] text-slate-500 mt-1">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-6 relative inline-block">
                Kategori
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full"></span>
              </h3>
              <ul className="space-y-2">
                {[
                  { name: 'Akademik', count: 15 },
                  { name: 'Acara & Kegiatan', count: 8 },
                  { name: 'Olahraga', count: 12 },
                  { name: 'Prestasi', count: 5 },
                ].map((cat, i) => (
                  <li key={i}>
                    <Link to={`/blog?category=${cat.name}`} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-primary transition-colors group">
                      <span className="font-medium">{cat.name}</span>
                      <span className="bg-slate-100 text-slate-500 text-xs px-2 py-0.5 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">{cat.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
