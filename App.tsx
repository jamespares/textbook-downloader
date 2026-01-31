import React, { useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { BookCard } from './components/BookCard';
import { EmptyState } from './components/EmptyState';
import { searchBooks } from './services/geminiService';
import { Book, SearchState } from './types';
import { BookOpen, Github, Info, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<SearchState>({
    query: '',
    isLoading: false,
    results: [],
    error: null,
  });

  const handleSearch = useCallback(async (query: string) => {
    setState(prev => ({ ...prev, query, isLoading: true, error: null }));
    
    try {
      const results = await searchBooks(query);
      setState(prev => ({
        ...prev,
        isLoading: false,
        results: results,
      }));
    } catch (error) {
      console.error(error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: "Unable to complete search. The AI service might be busy or the query was too complex. Please try again.",
      }));
    }
  }, []);

  return (
    <div className="min-h-screen bg-paper text-gray-800 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-library-600 text-white p-2 rounded-lg">
              <BookOpen size={24} />
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-gray-900 tracking-tight">Textbook Hunter</h1>
              <span className="text-xs text-library-500 font-medium uppercase tracking-wider hidden sm:block">Public Domain Explorer</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <a href="https://archive.org" target="_blank" className="hidden md:block text-xs text-gray-500 hover:text-library-600 font-medium">Archive.org</a>
             <span className="hidden md:block text-gray-300">|</span>
             <a href="https://gutenberg.org" target="_blank" className="hidden md:block text-xs text-gray-500 hover:text-library-600 font-medium">Gutenberg.org</a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-library-900 mb-4">
              Rediscover Human Knowledge
            </h2>
            <p className="text-lg text-library-500 max-w-2xl mx-auto">
              Access millions of free textbooks and literary classics seamlessly.
            </p>
          </div>
          <SearchBar onSearch={handleSearch} isLoading={state.isLoading} />
        </div>

        {/* Error State */}
        {state.error && (
           <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-lg flex items-center gap-3 max-w-3xl mx-auto mb-8 animate-fade-in">
             <AlertCircle size={20} />
             <p>{state.error}</p>
           </div>
        )}

        {/* Results Grid */}
        {!state.isLoading && state.results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up">
            {state.results.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!state.isLoading && state.results.length === 0 && !state.error && (
          <EmptyState />
        )}
        
        {/* Loading Skeletons - Simple implementation for visual feedback */}
        {state.isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
             {[...Array(8)].map((_, i) => (
               <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 h-96 animate-pulse flex flex-col overflow-hidden">
                 <div className="h-48 bg-gray-200"></div>
                 <div className="p-5 flex-1 flex flex-col gap-3">
                   <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                   <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                   <div className="flex-1"></div>
                   <div className="h-8 bg-gray-200 rounded w-full"></div>
                 </div>
               </div>
             ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
           <p>© {new Date().getFullYear()} Textbook Hunter. Accessing content from external public domains.</p>
           <div className="flex items-center gap-2">
             <Info size={16} />
             <span>Not affiliated with Internet Archive or Project Gutenberg.</span>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;