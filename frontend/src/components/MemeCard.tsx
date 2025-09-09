import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ChevronUp, ChevronDown, User, Calendar, Trash2, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from './ui/dialog';
import type { Meme } from '../App';

interface MemeCardProps {
  meme: Meme;
  onVote: (memeId: string, voteType: 'up' | 'down') => void;
  onDelete?: (memeId: string) => void;
  currentUser?: string;
}

export function MemeCard({ meme, onVote, onDelete, currentUser }: MemeCardProps) {
  const [hasVoted, setHasVoted] = useState<'up' | 'down' | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const isOwner = currentUser === meme.author;

  const handleVote = (voteType: 'up' | 'down') => {
    // Toggle vote if clicking the same button, otherwise switch vote
    const newVote = hasVoted === voteType ? null : voteType;
    
    // If changing from one vote to another, adjust the count accordingly
    if (hasVoted && hasVoted !== voteType) {
      onVote(meme.id, hasVoted === 'up' ? 'down' : 'up'); // Undo previous vote
    }
    
    if (newVote) {
      onVote(meme.id, newVote);
    } else if (hasVoted) {
      // Undo the current vote
      onVote(meme.id, hasVoted === 'up' ? 'down' : 'up');
    }
    
    setHasVoted(newVote);
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(meme.id);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-cyan-500/0 to-fuchsia-500/0 group-hover:from-purple-500/5 group-hover:via-cyan-500/5 group-hover:to-fuchsia-500/5 transition-all duration-300 rounded-xl"></div>
        
        {/* Image container - Clickable */}
        <div 
          className="relative aspect-square overflow-hidden cursor-pointer"
          onClick={() => setIsDialogOpen(true)}
        >
          <ImageWithFallback
            src={meme.imageUrl}
            alt={meme.caption}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
          
          {/* Vote buttons overlay */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleVote('up');
              }}
              className={`
                group/btn p-2 rounded-lg backdrop-blur-md transition-all duration-300
                ${hasVoted === 'up' 
                  ? 'bg-green-500/30 text-green-300 shadow-lg shadow-green-500/25' 
                  : 'bg-slate-900/60 text-gray-300 hover:bg-green-500/20 hover:text-green-300'
                }
              `}
            >
              {/* Using thumbs up icon instead of chevron */}
              👍
              <span className={`transition-all duration-300 text-lg ${hasVoted === 'up' ? 'scale-110' : 'group-hover/btn:scale-110'}`}></span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleVote('down');
              }}
              className={`
                group/btn p-2 rounded-lg backdrop-blur-md transition-all duration-300
                ${hasVoted === 'down' 
                  ? 'bg-red-500/30 text-red-300 shadow-lg shadow-red-500/25' 
                  : 'bg-slate-900/60 text-gray-300 hover:bg-red-500/20 hover:text-red-300'
                }
              `}
            >
              {/* Using thumbs down icon instead of chevron */}
              👎
              <span className={`transition-all duration-300 text-lg ${hasVoted === 'down' ? 'scale-110' : 'group-hover/btn:scale-110'}`}></span>
            </Button>
          </div>
          
          {/* Vote score */}
          <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg">
            <span className="text-white font-semibold">{meme.votes}</span>
          </div>

          {/* Delete button removed from feed view */}
        </div>
        
        {/* Content */}
        <div 
          className="relative p-4 cursor-pointer" 
          onClick={() => setIsDialogOpen(true)}
        >
          <h3 className="text-white font-semibold mb-3 leading-relaxed">
            {meme.caption}
          </h3>
          
          <div className="flex items-center justify-between text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <User size={14} />
              <span>{meme.author}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{new Date(meme.uploadDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Meme Detail Dialog - Improved as modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg md:max-w-2xl bg-slate-900 border-purple-500/30 p-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {meme.caption}
            </DialogTitle>
            <DialogClose className="absolute right-4 top-4 opacity-70 hover:opacity-100">
              <X className="h-4 w-4" />
            </DialogClose>
          </DialogHeader>
          <div className="grid gap-4 mt-2">
            <div className="rounded-lg overflow-hidden bg-slate-950 flex justify-center">
              <ImageWithFallback
                src={meme.imageUrl}
                alt={meme.caption}
                className="w-auto h-auto max-h-[60vh] max-w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleVote('up')}
                  className={`
                    p-2 rounded-lg transition-all duration-300
                    ${hasVoted === 'up' 
                      ? 'bg-green-500/30 text-green-300' 
                      : 'text-gray-300 hover:bg-green-500/20 hover:text-green-300'
                    }
                  `}
                >
                  👍
                </Button>
                
                <span className="text-lg font-semibold text-gray-300">{meme.votes}</span>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleVote('down')}
                  className={`
                    p-2 rounded-lg transition-all duration-300
                    ${hasVoted === 'down' 
                      ? 'bg-red-500/30 text-red-300' 
                      : 'text-gray-300 hover:bg-red-500/20 hover:text-red-300'
                    }
                  `}
                >
                  👎
                </Button>
              </div>
              <div className="text-sm text-gray-400">
                Posted by <span className="text-purple-400">@{meme.author}</span> on {new Date(meme.uploadDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog removed from feed view */}
    </>
  );
}