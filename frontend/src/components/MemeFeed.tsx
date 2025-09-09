import { motion } from 'motion/react';
import { MemeCard } from './MemeCard';
import type { Meme } from '../App';
import { useEffect, useState, useRef, useCallback } from 'react';

interface MemeFeedProps {
  memes: Meme[];
  onVote: (memeId: string, voteType: 'up' | 'down') => void;
  onDelete?: (memeId: string) => void;
  currentUser?: string;
}

export function MemeFeed({ memes, onVote, onDelete, currentUser }: MemeFeedProps) {
  const [visibleMemes, setVisibleMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const loaderRef = useRef<HTMLDivElement>(null);
  const ITEMS_PER_PAGE = 9;

  // Initialize with first batch of memes
  useEffect(() => {
    if (memes.length > 0) {
      setVisibleMemes(memes.slice(0, ITEMS_PER_PAGE));
    }
  }, [memes]);

  // Infinite scroll implementation
  const loadMoreMemes = useCallback(() => {
    if (loading || visibleMemes.length >= memes.length) return;
    
    setLoading(true);
    const nextPage = page + 1;
    const startIndex = page * ITEMS_PER_PAGE;
    const endIndex = nextPage * ITEMS_PER_PAGE;
    const nextMemes = memes.slice(startIndex, endIndex);
    
    // Simulate network delay for smoother UX
    setTimeout(() => {
      setVisibleMemes(prev => [...prev, ...nextMemes]);
      setPage(nextPage);
      setLoading(false);
    }, 500);
  }, [loading, memes, page, visibleMemes.length]);

  // Intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && visibleMemes.length < memes.length) {
          loadMoreMemes();
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loadMoreMemes, loading, memes.length, visibleMemes.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Meme Battleground
        </h1>
        <p className="text-gray-400">Cast your votes and witness the chaos unfold</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-h-[calc(100vh-200px)] overflow-y-auto pb-4 scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-slate-800"
      >
        {visibleMemes.map((meme, index) => (
          <motion.div
            key={meme.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: Math.min(index * 0.05, 1), // Cap delay for better UX with many items
              type: "spring",
              stiffness: 100
            }}
          >
            <MemeCard meme={meme} onVote={onVote} currentUser={currentUser} />
          </motion.div>
        ))}
      </motion.div>
      
      {/* Loading indicator for infinite scroll */}
      {visibleMemes.length < memes.length && (
        <div ref={loaderRef} className="flex justify-center py-8">
          <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {memes.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">🎭</div>
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No memes in the arena yet</h3>
          <p className="text-gray-500">Be the first to upload a meme and start the battle!</p>
        </motion.div>
      )}
    </div>
  );
}