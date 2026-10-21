import React from 'react';
import { useStore } from '../store/StoreContext';

const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useStore();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
      className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors"
      aria-label="Toggle language"
    >
      <span>{language === 'en' ? '🇮🇳' : '🇬🇧'}</span>
      <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
    </button>
  );
};

export default LanguageToggle;
