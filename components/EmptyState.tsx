import React from 'react';
import { Library } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="bg-white p-6 rounded-full shadow-lg mb-6 text-library-500 animate-pulse">
        <Library size={48} />
      </div>
      <h2 className="text-2xl font-serif font-bold text-gray-800 mb-2">
        Your Digital Library Awaits
      </h2>
      <p className="text-gray-500 max-w-md leading-relaxed">
        Search for millions of free public domain books. 
        We use AI to instantly locate textbooks and classics from the Internet Archive and Project Gutenberg.
      </p>
      
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
        {['Classic Literature', 'Computer Science', 'History', 'Physics'].map((tag) => (
          <div key={tag} className="bg-white border border-library-100 rounded-lg py-2 px-3 text-xs text-gray-500 font-medium shadow-sm flex items-center justify-center">
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
};
