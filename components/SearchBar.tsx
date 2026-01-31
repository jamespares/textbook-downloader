import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-library-300 to-library-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-white shadow-xl rounded-lg overflow-hidden border border-library-100">
          <div className="pl-6 text-library-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            className="w-full py-4 px-4 text-gray-700 leading-tight focus:outline-none placeholder-library-300 font-sans"
            placeholder="Search for '1984', 'Calculus', or 'History of Art'..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !value.trim()}
            className="bg-library-600 hover:bg-library-700 text-white font-medium py-4 px-8 transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>Searching</span>
              </>
            ) : (
              <span>Find Books</span>
            )}
          </button>
        </div>
      </form>
      <p className="mt-3 text-center text-sm text-library-400 font-medium">
        Powered by Gemini AI • Searching Internet Archive & Project Gutenberg
      </p>
    </div>
  );
};
