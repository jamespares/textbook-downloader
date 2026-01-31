export interface Book {
  id: string;
  title: string;
  author: string;
  year?: string;
  description: string;
  source: 'Internet Archive' | 'Project Gutenberg';
  url: string;
  coverUrl?: string;
  format?: string[];
}

export interface SearchState {
  query: string;
  isLoading: boolean;
  results: Book[];
  error: string | null;
}

export enum SortOption {
  RELEVANCE = 'Relevance',
  YEAR_DESC = 'Newest',
  YEAR_ASC = 'Oldest',
}
