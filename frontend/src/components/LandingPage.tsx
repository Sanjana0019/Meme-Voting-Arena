import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Authentication } from './Authentication';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from './ui/dialog';
import { X } from 'lucide-react';

interface UserData {
  username: string;
  email: string;
  joinDate: string;
  level: number;
  memesUploaded: number;
  totalVotes: number;
}

interface LandingPageProps {
  onLogin: (username: string, userData: UserData) => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const [displayText, setDisplayText] = useState('');
  const [showAuth, setShowAuth] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const fullText = 'Welcome to Meme Voting Arena 🎭';

  // Typing effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const handleAuthLogin = (username: string, userData: UserData) => {
    setShowAuth(false);
    onLogin(username, userData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main title with typing effect */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent mb-4">
            {displayText}
            <span className="animate-pulse">|</span>
          </h1>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12"
        >
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Step into the ultimate cyberpunk battleground where memes compete for digital supremacy. 
            Vote, upload, and claim your place in the neon-lit hall of fame.
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button 
            onClick={() => setShowAuth(true)}
            className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 min-w-[200px]"
          >
            <span className="relative z-10">Enter Arena</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Button>

          <Button 
            variant="outline" 
            className="border-2 border-purple-500/50 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 min-w-[200px] hover:shadow-lg hover:shadow-purple-500/25"
            onClick={() => setShowLearnMore(true)}
          >
            Learn More
          </Button>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {[
            { icon: '🗳️', title: 'Vote & Battle', desc: 'Cast your votes in epic meme showdowns' },
            { icon: '📤', title: 'Upload Creations', desc: 'Share your masterpieces with the arena' },
            { icon: '🏆', title: 'Climb Rankings', desc: 'Rise through the cyberpunk leaderboards' }
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-lg bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 hover:border-cyan-500/40 transition-all duration-300">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-purple-300 mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Authentication Modal */}
        {showAuth && (
          <Authentication 
            onLogin={handleAuthLogin}
            onClose={() => setShowAuth(false)}
          />
        )}
        
        {/* Learn More Modal */}
        <Dialog open={showLearnMore} onOpenChange={setShowLearnMore}>
          <DialogContent className="sm:max-w-lg md:max-w-2xl bg-slate-900 border-purple-500/30">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Welcome to Meme Arena
              </DialogTitle>
              <DialogClose className="absolute right-4 top-4 opacity-70 hover:opacity-100">
                <X className="h-4 w-4" />
              </DialogClose>
            </DialogHeader>
            
            <div className="mt-4 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-purple-300 mb-2">How it works</h3>
                <p className="text-gray-300">
                  Meme Arena is the ultimate battleground for meme enthusiasts! Upload your funniest memes, 
                  vote on others' creations, and compete for the top spot on our leaderboard. 
                  Our cyberpunk-themed platform makes sharing and enjoying memes a visually stunning experience.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-cyan-300 mb-2">Why it's cool</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Earn XP and level up as you participate</li>
                  <li>Unlock achievements for your meme-sharing prowess</li>
                  <li>Track your stats and see how your memes perform</li>
                  <li>Compete with friends for meme supremacy</li>
                </ul>
              </div>
              
              <div className="pt-4 flex justify-center">
                <Button 
                  onClick={() => {
                    setShowLearnMore(false);
                    setShowAuth(true);
                  }}
                  className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  <span className="relative z-10">Enter Arena</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}