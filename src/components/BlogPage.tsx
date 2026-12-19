import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';
import ImageWithFallback from './ImageWithFallback';

interface BlogPageProps {
  navigate: (route: Route) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ navigate }) => {
  const { blogPosts } = useStore();

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="font-handwritten text-2xl text-[#8B6F47] mb-2">Car Care Tips & Guides</p>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white font-serif mb-4">Our Blog</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Expert advice, buying guides, and maintenance tips to keep your car in top condition.
          </p>
          <div className="w-24 h-1 bg-[#8B6F47] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map(post => (
            <article
              key={post.id}
              onClick={() => navigate({ page: 'blog-post', id: post.id })}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  fallbackIcon="📝"
                  fallbackText={post.category}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-[#F5EDE0] dark:bg-gray-700 text-[#8B6F47] dark:text-[#E8C9A0] px-3 py-1 rounded-full font-semibold">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">{post.readTime} min read</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#8B6F47] transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>By {post.author}</span>
                  <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
