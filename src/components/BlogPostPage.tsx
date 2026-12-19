import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface BlogPostPageProps {
  postId: string;
  navigate: (route: Route) => void;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ postId, navigate }) => {
  const { getBlogPost } = useStore();
  const post = getBlogPost(postId);
  const [imageError, setImageError] = React.useState(false);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-gray-600 dark:text-gray-400">Blog post not found</p>
          <button
            onClick={() => navigate({ page: 'blog' })}
            className="mt-4 text-[#8B6F47] font-semibold hover:underline"
          >
            ← Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button
          onClick={() => navigate({ page: 'blog' })}
          className="text-[#8B6F47] hover:underline text-sm font-semibold mb-6 inline-block"
        >
          ← Back to Blog
        </button>

        <article className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="h-64 sm:h-96 overflow-hidden">
            {imageError ? (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#E8C9A0] to-[#D4A574]">
                <div className="text-center">
                  <div className="text-6xl mb-2">📝</div>
                  <p className="text-lg text-[#6B5437] font-semibold">{post.category}</p>
                </div>
              </div>
            ) : (
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs bg-[#F5EDE0] dark:bg-gray-700 text-[#8B6F47] dark:text-[#E8C9A0] px-3 py-1 rounded-full font-semibold">
                {post.category}
              </span>
              <span className="text-xs text-gray-500">{post.readTime} min read</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-serif mb-4">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
              <span>By {post.author}</span>
              <span>•</span>
              <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>

            <div className="prose prose-sm max-w-none text-gray-700 dark:text-gray-300 leading-relaxed">
              {post.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return <h2 key={idx} className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">{paragraph.replace(/\*\*/g, '')}</h2>;
                }
                if (paragraph.startsWith('**')) {
                  const [title, ...rest] = paragraph.split('\n');
                  return (
                    <div key={idx} className="mb-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title.replace(/\*\*/g, '')}</h3>
                      <p className="whitespace-pre-line">{rest.join('\n')}</p>
                    </div>
                  );
                }
                return <p key={idx} className="mb-4 whitespace-pre-line">{paragraph}</p>;
              })}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 bg-[#F5EDE0] dark:bg-gray-700 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Need These Products?</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                All the products mentioned in this article are available at Arihant Enterprises with quality assurance and easy returns.
              </p>
              <button
                onClick={() => navigate({ page: 'shop' })}
                className="bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105"
              >
                Shop Now →
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPostPage;
