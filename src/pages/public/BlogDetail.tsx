import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSchoolStore } from '../../store/schoolStore';
import { useCommentStore } from '../../store/commentStore';
import { useBlogStore } from '../../store/blogStore';
import { Calendar, ArrowLeft, ArrowRight, Facebook, Twitter, Link as LinkIcon, CheckCircle } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { school } = useSchoolStore();
  const { getCommentsByPost, addComment } = useCommentStore();
  const { getPostById, posts } = useBlogStore();
  
  const post = getPostById(id || '');

  useEffect(() => {
    if (!post || (post.schoolId && school?.id && post.schoolId !== school.id)) {
      navigate('/blog');
    }
  }, [post, navigate, school]);

  const [commentForm, setCommentForm] = useState({
    name: '',
    email: '',
    content: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Get approved comments for this post
  const postComments = getCommentsByPost(id || '').filter(c => c.status === 'approved');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !commentForm.name || !commentForm.email || !commentForm.content) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      addComment({
        postId: id,
        name: commentForm.name,
        email: commentForm.email,
        content: commentForm.content
      });
      
      setIsSubmitting(false);
      setIsSuccess(true);
      setCommentForm({ name: '', email: '', content: '' });
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  if (!post || (post.schoolId && school?.id && post.schoolId !== school.id)) return null;

  return (
    <div className="bg-background-light min-h-screen">
      {/* Hero Section */}
      <div className="w-full bg-slate-900 relative h-[500px] group">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${post.imageUrl || `https://picsum.photos/seed/${school?.id}-blog-main/1200/600`}')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-slate-900/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-full flex flex-col justify-end pb-16 relative z-10">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-slate-900 text-sm font-bold">
                {post.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-slate-300 text-sm md:text-base">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white/20">
                  <img alt="Author" className="w-full h-full object-cover" src={`https://picsum.photos/seed/${school?.id}-author/100/100`} referrerPolicy="no-referrer" />
                </div>
                <span className="font-medium text-white">Oleh {post.author}</span>
              </div>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-slate-500"></span>
              <span className="flex items-center gap-2"><Calendar className="w-5 h-5" /> {post.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Column: Article */}
            <main className="w-full lg:w-2/3 order-1">
              <div className="bg-surface-light p-8 md:p-12 rounded-xl shadow-sm border border-slate-200 relative">
                
                <article 
                  className="prose prose-lg prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-primary hover:prose-a:text-blue-600"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags & Share */}
                <div className="mt-12 pt-8 border-t border-slate-200">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-sm font-bold text-slate-900">Tag:</span>
                    <div className="flex flex-wrap gap-2">
                      <a className="px-3 py-1 bg-slate-100 hover:bg-primary hover:text-white text-slate-600 text-xs rounded-full transition-colors font-medium" href="#">Pendidikan</a>
                      <a className="px-3 py-1 bg-slate-100 hover:bg-primary hover:text-white text-slate-600 text-xs rounded-full transition-colors font-medium" href="#">STEM</a>
                      <a className="px-3 py-1 bg-slate-100 hover:bg-primary hover:text-white text-slate-600 text-xs rounded-full transition-colors font-medium" href="#">Inovasi</a>
                    </div>
                  </div>

                  {/* Share Section */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-sm font-bold text-slate-900">Bagikan postingan ini:</span>
                    <div className="flex flex-wrap gap-3">
                      <a className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" title="Share on X">
                        <Twitter className="w-4 h-4" />
                      </a>
                      <a className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" title="Share on Facebook">
                        <Facebook className="w-4 h-4" />
                      </a>
                      <a className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm" href={`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' ' + window.location.href)}`} target="_blank" rel="noopener noreferrer" title="Share on WhatsApp">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                      </a>
                      <a className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm" href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" title="Share on LinkedIn">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                      </a>
                      <button 
                        className="w-10 h-10 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center hover:scale-110 transition-transform shadow-sm" 
                        title="Copy Link"
                        onClick={() => {
                          navigator.clipboard.writeText(window.location.href);
                          alert('Tautan disalin!');
                        }}
                      >
                        <LinkIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post Navigation */}
              <div className="mt-8 flex justify-between items-center px-2 pb-8 border-b border-slate-200">
                <a className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors text-sm font-medium group" href="#">
                  <span className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-primary transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                  Artikel Sebelumnya
                </a>
                <a className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors text-sm font-medium group" href="#">
                  Artikel Selanjutnya
                  <span className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-primary transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              </div>

              {/* Comments Section */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                  {postComments.length} Komentar
                  <span className="text-sm font-normal text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full ml-2">Dimoderasi</span>
                </h3>

                {/* Comment Form */}
                <div className="bg-surface-light p-6 sm:p-8 rounded-xl shadow-sm border border-slate-200 mb-12">
                  <h4 className="text-lg font-bold text-slate-900 mb-4">Tinggalkan Komentar</h4>
                  
                  {isSuccess ? (
                    <div className="bg-emerald-50 text-emerald-700 p-6 rounded-xl flex flex-col items-center justify-center text-center space-y-3 border border-emerald-100">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold mb-1">Komentar Terkirim!</h5>
                        <p className="text-emerald-600 text-sm">Terima kasih atas komentar Anda. Komentar sedang menunggu moderasi sebelum ditampilkan.</p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleCommentSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-1">
                          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="name">Nama Lengkap</label>
                          <input 
                            required
                            value={commentForm.name}
                            onChange={(e) => setCommentForm({...commentForm, name: e.target.value})}
                            className="w-full rounded-lg border-slate-300 focus:border-primary focus:ring-primary shadow-sm py-2.5 px-3 border" 
                            id="name" 
                            placeholder="Budi Santoso" 
                            type="text" 
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Alamat Email</label>
                          <input 
                            required
                            value={commentForm.email}
                            onChange={(e) => setCommentForm({...commentForm, email: e.target.value})}
                            className="w-full rounded-lg border-slate-300 focus:border-primary focus:ring-primary shadow-sm py-2.5 px-3 border" 
                            id="email" 
                            placeholder="budi@example.com" 
                            type="email" 
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="comment">Komentar</label>
                        <textarea 
                          required
                          value={commentForm.content}
                          onChange={(e) => setCommentForm({...commentForm, content: e.target.value})}
                          className="w-full rounded-lg border-slate-300 focus:border-primary focus:ring-primary shadow-sm py-3 px-3 border" 
                          id="comment" 
                          placeholder="Bagikan pemikiran Anda..." 
                          rows={4}
                        ></textarea>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <p className="text-xs text-slate-500 italic">Alamat email Anda tidak akan dipublikasikan.</p>
                        <button 
                          type="submit"
                          disabled={isSubmitting}
                          className="px-6 py-2.5 bg-secondary text-slate-900 font-bold rounded-lg hover:bg-yellow-300 transition-all shadow-md hover:shadow-lg text-sm disabled:opacity-70"
                        >
                          {isSubmitting ? 'Mengirim...' : 'Kirim Komentar'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Comments List */}
                <div className="space-y-8">
                  {postComments.length > 0 ? (
                    postComments.map((comment) => (
                      <div key={comment.id} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden border border-slate-200 flex items-center justify-center text-slate-500 font-bold text-lg">
                            {comment.name.charAt(0).toUpperCase()}
                          </div>
                        </div>
                        <div className="flex-grow">
                          <div className="bg-surface-light p-5 rounded-lg rounded-tl-none border border-slate-100 shadow-sm relative group">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h5 className="font-bold text-slate-900 text-base">{comment.name}</h5>
                                <span className="text-xs text-slate-500 font-medium">
                                  {new Date(comment.createdAt).toLocaleDateString('id-ID', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                              {comment.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-slate-500">
                      Belum ada komentar. Jadilah yang pertama berkomentar!
                    </div>
                  )}
                </div>
              </div>
            </main>

            {/* Right Column: Sidebar */}
            <aside className="w-full lg:w-1/3 order-2 flex flex-col gap-8">
              
              {/* Popular Posts */}
              <div className="bg-slate-900 rounded-xl p-6 shadow-xl border border-slate-800">
                <h3 className="font-bold text-lg text-white mb-6 border-b border-slate-700 pb-3 flex items-center gap-2">
                  <span className="w-2 h-6 bg-secondary rounded-full"></span>
                  Artikel Populer
                </h3>
                <div className="flex flex-col gap-6">
                  {posts
                    .filter(p => p.id !== post.id && p.status === 'Diterbitkan')
                    .sort((a, b) => (b.views || 0) - (a.views || 0))
                    .slice(0, 5)
                    .map((related, i) => (
                    <Link key={i} to={`/blog/${related.id}`} className="flex gap-4 group cursor-pointer relative">
                      <div className="absolute -left-2 -top-2 w-6 h-6 bg-secondary text-slate-900 rounded-full flex items-center justify-center text-[10px] font-black z-10 shadow-lg border-2 border-slate-900">
                        {i + 1}
                      </div>
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-slate-700">
                        <img 
                          src={related.imageUrl || `https://picsum.photos/seed/${school?.id}-related-${i}/200/200`} 
                          alt={related.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-[9px] text-secondary font-bold uppercase tracking-widest mb-1">{related.category}</span>
                        <h4 className="text-sm font-bold text-slate-100 leading-snug group-hover:text-secondary transition-colors line-clamp-2">
                          {related.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-slate-400">{related.date}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Latest Posts */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-6 border-b border-slate-100 pb-3">Artikel Terbaru</h3>
                <div className="flex flex-col gap-6">
                  {posts
                    .filter(p => p.id !== post.id && p.status === 'Diterbitkan')
                    .sort((a, b) => {
                      const dateA = new Date(a.date).getTime();
                      const dateB = new Date(b.date).getTime();
                      return dateB - dateA;
                    })
                    .slice(0, 5)
                    .map((latest, i) => (
                    <Link key={`latest-${i}`} to={`/blog/${latest.id}`} className="flex gap-4 group cursor-pointer">
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={latest.imageUrl || `https://picsum.photos/seed/${school?.id}-latest-${i}/200/200`} 
                          alt={latest.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">{latest.category}</span>
                        <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {latest.title}
                        </h4>
                        <span className="text-[11px] text-slate-500 mt-1">{latest.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-4">Kategori</h3>
                <ul className="space-y-2">
                  {[
                    { name: 'Akademik', count: 15 },
                    { name: 'Acara & Kegiatan', count: 8 },
                    { name: 'Olahraga', count: 12 },
                    { name: 'Prestasi', count: 5 },
                  ].map((cat, i) => (
                    <li key={i}>
                      <Link to={`/blog?category=${cat.name}`} className="flex justify-between items-center py-2 px-3 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors group">
                        <span>{cat.name}</span>
                        <span className="bg-slate-100 text-slate-500 text-xs px-2 py-0.5 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">{cat.count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            
          </div>
        </div>
      </section>
    </div>
  );
}
