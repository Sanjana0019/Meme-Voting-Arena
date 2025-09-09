import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { MemeFeed } from './components/MemeFeed';
import { UploadMeme } from './components/UploadMeme';
import { Leaderboard } from './components/Leaderboard';
import { UserProfile } from './components/UserProfile';
import { Navigation } from './components/Navigation';

export type Page = 'landing' | 'feed' | 'upload' | 'leaderboard' | 'profile';

export interface Meme {
  id: string;
  imageUrl: string;
  caption: string;
  votes: number;
  author: string;
  uploadDate: string;
}

export interface UserData {
  username: string;
  email: string;
  joinDate: string;
  level: number;
  memesUploaded: number;
  totalVotes: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    // If user is already logged in, go to feed, otherwise landing
    const storedUser = localStorage.getItem('memeArenaUser');
    return storedUser ? 'feed' : 'landing';
  });
  const [user, setUser] = useState(() => {
    // Check if user is stored in localStorage
    return localStorage.getItem('memeArenaUser') || null;
  });
  const [userData, setUserData] = useState(() => {
    // Check if userData is stored in localStorage
    const storedData = localStorage.getItem('memeArenaUserData');
    return storedData ? JSON.parse(storedData) as UserData : null;
  });
  const [userVotes, setUserVotes] = useState({} as Record<string, 'up' | 'down'>);

  // Mock meme data with the fetched images
  const [memes, setMemes] = useState([
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1605706275526-ded7b77e5e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMG1lbWUlMjBjYXR8ZW58MXx8fHwxNzU3MzI0NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      caption: 'When you finally understand async/await',
      votes: 142,
      author: 'CodeMaster',
      uploadDate: '2025-01-08'
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1655558133154-33603bc0f72d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMGRvZyUyMG1lbWV8ZW58MXx8fHwxNzU3MzI0NTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      caption: 'Me explaining my code to senior developers',
      votes: 98,
      author: 'JuniorDev',
      uploadDate: '2025-01-07'
    },
    {
      id: '3',
      imageUrl: 'https://images.unsplash.com/photo-1642067790937-0b5447355470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMG1lbWV8ZW58MXx8fHwxNzU3MzI0NTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      caption: 'When your code works on first try',
      votes: 87,
      author: 'LuckyDevs',
      uploadDate: '2025-01-06'
    },
    {
      id: '4',
      imageUrl: 'https://images.unsplash.com/photo-1618102230742-c0c41176e8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMHdlZWtlbmQlMjBtZW1lfGVufDF8fHx8MTc1NzMyNDUyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      caption: 'Weekend plans vs Monday reality',
      votes: 156,
      author: 'WeekendWarrior',
      uploadDate: '2025-01-05'
    },
    {
      id: '5',
      imageUrl: 'https://images.unsplash.com/photo-1605706275526-ded7b77e5e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMG1lbWUlMjBjYXR8ZW58MXx8fHwxNzU3MzI0NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      caption: 'That feeling when you fix a bug',
      votes: 73,
      author: 'BugSlayer',
      uploadDate: '2025-01-04'
    }
  ] as Meme[]);

  const handleLogin = (username: string, userInfo: UserData) => {
    setUser(username);
    setUserData(userInfo);
    setCurrentPage('feed');
  };

  const handleVote = (memeId: string, voteType: 'up' | 'down') => {
    setMemes(prevMemes =>
      prevMemes.map(meme =>
        meme.id === memeId
          ? { ...meme, votes: meme.votes + (voteType === 'up' ? 1 : -1) }
          : meme
      )
    );
  };
  
  const handleDeleteMeme = (memeId: string) => {
    // Remove the meme from the list
    setMemes(prevMemes => prevMemes.filter(meme => meme.id !== memeId));
    
    // Update user stats if needed
    if (userData) {
      setUserData(prev => 
        prev ? { ...prev, memesUploaded: prev.memesUploaded - 1 } : prev
      );
    }
  };

  const handleAddMeme = (newMeme: Omit<Meme, 'id' | 'votes' | 'uploadDate'>) => {
    const meme: Meme = {
      ...newMeme,
      id: Date.now().toString(),
      votes: 0,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setMemes(prevMemes => [meme, ...prevMemes]);
    
    // Update user stats
    if (userData) {
      setUserData(prev => 
        prev ? { ...prev, memesUploaded: prev.memesUploaded + 1 } : prev
      );
    }
    
    setCurrentPage('feed');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Cyberpunk background effects */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a855f7' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-fuchsia-500/10 animate-pulse"></div>
      
      {user && currentPage !== 'landing' && (
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} user={user} userData={userData} />
      )}
      
      <main className="relative z-10">
        {currentPage === 'landing' && (
          <LandingPage onLogin={handleLogin} />
        )}
        {currentPage === 'feed' && user && (
          <MemeFeed memes={memes} onVote={handleVote} onDelete={handleDeleteMeme} currentUser={user} />
        )}
        {currentPage === 'upload' && user && (
          <UploadMeme onAddMeme={handleAddMeme} user={user} />
        )}
        {currentPage === 'leaderboard' && user && (
          <Leaderboard memes={memes} />
        )}
        {currentPage === 'profile' && user && userData && (
          <UserProfile 
            userData={userData} 
            userMemes={memes.filter(meme => meme.author === user)}
            onDelete={handleDeleteMeme}
          />
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900/80 backdrop-blur-md border-t border-purple-500/30 py-4 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="text-gray-400 text-sm">
            🚀 Built by Sanjana Patil
          </p>
        </div>
      </footer>
    </div>
  );
}