import React from 'react';
import { Book } from '../types';
import { BookOpen, ExternalLink, Download } from 'lucide-react';

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  // Placeholder image strategy if none returned
  const defaultCover = `https://picsum.photos/seed/${book.title.replace(/\s/g, '')}/300/450`;
  const displayImage = book.coverUrl && book.coverUrl.startsWith('http') ? book.coverUrl : defaultCover;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-library-100 overflow-hidden flex flex-col h-full group">
      <div className="relative h-64 overflow-hidden bg-library-100">
        <img 
          src={displayImage} 
          alt={book.title}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=No+Cover';
          }}
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 text-xs font-bold uppercase rounded shadow-sm ${
            book.source === 'Project Gutenberg' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {book.source === 'Project Gutenberg' ? 'Gutenberg' : 'Archive.org'}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="font-serif text-lg font-bold text-gray-900 leading-tight mb-1 line-clamp-2" title={book.title}>
            {book.title}
          </h3>
          <p className="text-library-500 text-sm font-medium mb-3">{book.author}</p>
          <p className="text-gray-500 text-xs mb-4 line-clamp-3 leading-relaxed">
            {book.description}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between gap-2">
          <div className="flex gap-1">
             {/* Format badges */}
             {book.format?.slice(0, 2).map(fmt => (
               <span key={fmt} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                 {fmt}
               </span>
             ))}
          </div>
          
          <a 
            href={book.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-library-600 hover:text-library-800 transition-colors"
          >
            <span>Download</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
