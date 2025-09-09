import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { Home, Upload, Trophy, User, Award, Calendar, BarChart3, LogOut } from 'lucide-react';
import type { Page, UserData } from '../App';

interface NavigationProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  user: string;
  userData: UserData | null;
}

export function Navigation({ currentPage, setCurrentPage, user, userData }: NavigationProps) {
  const navItems = [
    { id: 'feed', label: 'Feed', icon: Home },
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: User },
  ] as const;

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-purple-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Meme Arena 🎭
            </div>
          </motion.div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => setCurrentPage(item.id as Page)}
                  className={`
                    relative flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300
                    ${isActive 
                      ? 'bg-gradient-to-r from-purple-600/20 to-cyan-600/20 text-cyan-300 shadow-lg shadow-purple-500/20' 
                      : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{item.label}</span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-lg border border-purple-500/30"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Button>
              );
            })}
          </div>

          {/* User Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-purple-500/30 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <User size={16} className="text-purple-400" />
                  <span className="text-gray-300 text-sm font-medium">{user}</span>
                  <Badge 
                    variant="secondary" 
                    className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs px-2 py-0.5"
                  >
                    Lv.{userData?.level || 1}
                  </Badge>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 bg-slate-900/95 border-purple-500/50 backdrop-blur-md" align="end">
                <div className="space-y-4">
                  {/* User Header */}
                  <div className="flex items-center space-x-3 pb-3 border-b border-purple-500/30">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 flex items-center justify-center">
                      <User size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{user}</h3>
                      <p className="text-sm text-gray-400">{userData?.email}</p>
                    </div>
                  </div>

                  {/* User Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-cyan-400">{userData?.memesUploaded || 0}</div>
                      <div className="text-xs text-gray-400">Memes</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-purple-400">{userData?.totalVotes || 0}</div>
                      <div className="text-xs text-gray-400">Total Votes</div>
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Award size={14} className="text-purple-400" />
                      <span>Level {userData?.level || 1} Memer</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Calendar size={14} className="text-cyan-400" />
                      <span>Joined {userData?.joinDate || 'Today'}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400">
                      <BarChart3 size={14} className="text-fuchsia-400" />
                      <span>Arena Rank: Coming Soon</span>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="pt-3 border-t border-purple-500/30 space-y-2">
                    <Button
                      variant="ghost"
                      onClick={() => setCurrentPage('profile')}
                      className="w-full justify-start text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                    >
                      <User size={16} className="mr-2" />
                      View Full Profile
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        // Clear user data from localStorage
                        localStorage.removeItem('memeArenaUser');
                        localStorage.removeItem('memeArenaUserData');
                        // Reload the page to reset the app state
                        window.location.reload();
                      }}
                      className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <LogOut size={16} className="mr-2" />
                      Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}