import { motion } from 'motion/react';
import { Trophy, Crown, Medal, Award, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Meme } from '../App';

interface LeaderboardProps {
  memes: Meme[];
}

export function Leaderboard({ memes }: LeaderboardProps) {
  // Sort memes by votes in descending order and take top 5
  const topMemes = [...memes]
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 5);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-400" size={24} />;
      case 2:
        return <Medal className="text-gray-300" size={20} />;
      case 3:
        return <Award className="text-amber-600" size={20} />;
      default:
        return <Trophy className="text-purple-400" size={18} />;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/50 shadow-xl shadow-yellow-500/20";
      case 2:
        return "bg-gradient-to-r from-gray-500/20 to-slate-500/20 border-gray-500/50 shadow-lg shadow-gray-500/20";
      case 3:
        return "bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-amber-600/50 shadow-lg shadow-amber-600/20";
      default:
        return "bg-slate-800/50 border-purple-500/30 hover:border-cyan-500/40";
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-center"
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Hall of Fame
        </h1>
        <p className="text-gray-400">The elite memes that conquered the arena</p>
      </motion.div>

      {topMemes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No champions yet</h3>
          <p className="text-gray-500">Be the first to claim the throne!</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {topMemes.map((meme, index) => {
            const rank = index + 1;
            
            return (
              <motion.div
                key={meme.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className={`
                  relative p-6 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105
                  ${getRankStyle(rank)}
                `}
              >
                {/* Rank indicator */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-900/60 backdrop-blur-md">
                      {rank === 1 ? (
                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {getRankIcon(rank)}
                        </motion.div>
                      ) : (
                        getRankIcon(rank)
                      )}
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Rank #{rank}
                      </h3>
                      <p className="text-sm text-gray-400">@{meme.author}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-lg">
                    <TrendingUp size={16} className="text-green-400" />
                    <span className="text-white font-bold">{meme.votes}</span>
                    <span className="text-gray-400 text-sm">votes</span>
                  </div>
                </div>

                {/* Meme content */}
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={meme.imageUrl}
                      alt={meme.caption}
                      className="w-full h-full object-cover"
                    />
                    
                    {rank === 1 && (
                      <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/30 to-transparent"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium leading-relaxed truncate">
                      {meme.caption}
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Uploaded {new Date(meme.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Winner crown animation */}
                {rank === 1 && (
                  <div className="absolute -top-2 -right-2">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/50"
                    >
                      <Crown size={16} className="text-yellow-900" />
                    </motion.div>
                  </div>
                )}

                {/* Glow effect for top 3 */}
                {rank <= 3 && (
                  <div className={`
                    absolute inset-0 rounded-xl opacity-30 pointer-events-none
                    ${rank === 1 ? 'bg-gradient-to-r from-yellow-500/10 to-amber-500/10' : ''}
                    ${rank === 2 ? 'bg-gradient-to-r from-gray-500/10 to-slate-500/10' : ''}
                    ${rank === 3 ? 'bg-gradient-to-r from-amber-600/10 to-orange-600/10' : ''}
                  `} />
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Stats footer */}
      {topMemes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 bg-slate-800/30 backdrop-blur-sm rounded-lg p-4 border border-purple-500/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-400">{memes.length}</div>
              <div className="text-sm text-gray-400">Total Memes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">
                {memes.reduce((sum, meme) => sum + meme.votes, 0)}
              </div>
              <div className="text-sm text-gray-400">Total Votes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-fuchsia-400">
                {topMemes[0]?.votes || 0}
              </div>
              <div className="text-sm text-gray-400">Highest Score</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                {Math.round(memes.reduce((sum, meme) => sum + meme.votes, 0) / memes.length) || 0}
              </div>
              <div className="text-sm text-gray-400">Avg. Votes</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}