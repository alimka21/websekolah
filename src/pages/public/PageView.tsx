import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePageStore } from '../../store/pageStore';

export default function PageView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getPageBySlug } = usePageStore();
  
  const page = slug ? getPageBySlug(slug) : undefined;

  useEffect(() => {
    if (!page) {
      navigate('/');
    }
  }, [page, navigate]);

  if (!page) return null;

  return (
    <div className="bg-surface-light min-h-screen">
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{page.title}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
          <div 
            className="prose prose-lg prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
      </div>
    </div>
  );
}
