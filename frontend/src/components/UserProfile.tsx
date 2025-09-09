import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  User, 
  Award, 
  Trophy, 
  Calendar, 
  BarChart3, 
  TrendingUp, 
  Zap,
  Star,
  Target,
  Crown,
  Trash2
} from 'lucide-react';
import type { UserData, Meme } from '../App';

interface UserProfileProps {
  userData: UserData;
  userMemes: Meme[];
  onDelete?: (memeId: string) => void;
}

export function UserProfile({ userData, userMemes, onDelete }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'achievements' | 'memes'>('stats');
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);
  const [isMemeDialogOpen, setIsMemeDialogOpen] = useState(false);

  // Calculate user stats
  const totalVotesReceived = userMemes.reduce((sum, meme) => sum + meme.votes, 0);
  const averageVotesPerMeme = userMemes.length > 0 ? Math.round(totalVotesReceived / userMemes.length) : 0;
  const topMeme = userMemes.reduce((top, current) => 
    current.votes > (top?.votes || 0) ? current : top, userMemes[0]
  );

  // Experience calculation (level progression)
  const experiencePoints = (userData.memesUploaded * 50) + (totalVotesReceived * 10);
  const currentLevelXP = (userData.level - 1) * 200;
  const nextLevelXP = userData.level * 200;
  const progressToNextLevel = ((experiencePoints - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  // Achievements system
  const achievements = [
    {
      id: 'first_meme',
      name: 'First Steps',
      description: 'Upload your first meme',
      icon: Target,
      unlocked: userData.memesUploaded >= 1,
      progress: Math.min(userData.memesUploaded, 1),
      maxProgress: 1
    },
    {
      id: 'prolific',
      name: 'Prolific Creator',
      description: 'Upload 10 memes',
      icon: TrendingUp,
      unlocked: userData.memesUploaded >= 10,
      progress: Math.min(userData.memesUploaded, 10),
      maxProgress: 10
    },
    {
      id: 'popular',
      name: 'Crowd Favorite',
      description: 'Get 100 total votes',
      icon: Star,
      unlocked: totalVotesReceived >= 100,
      progress: Math.min(totalVotesReceived, 100),
      maxProgress: 100
    },
    {
      id: 'viral',
      name: 'Viral Sensation',
      description: 'Get 50 votes on a single meme',
      icon: Zap,
      unlocked: topMeme?.votes >= 50,
      progress: Math.min(topMeme?.votes || 0, 50),
      maxProgress: 50
    },
    {
      id: 'legend',
      name: 'Arena Legend',
      description: 'Reach level 10',
      icon: Crown,
      unlocked: userData.level >= 10,
      progress: Math.min(userData.level, 10),
      maxProgress: 10
    }
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        {/* Profile Header */}
        <Card className="bg-slate-800/50 border-purple-500/30">
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-600 via-cyan-600 to-fuchsia-600 flex items-center justify-center relative">
                <User size={32} className="text-white" />
                <div className="absolute -bottom-2 -right-2 bg-slate-900 rounded-full p-1">
                  <Badge className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs px-2 py-1">
                    Lv.{userData.level}
                  </Badge>
                </div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  {userData.username}
                </h1>
                <p className="text-gray-400 mb-3">{userData.email}</p>
                
                {/* Level Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-300">Level Progress</span>
                    <span className="text-cyan-300">{Math.round(progressToNextLevel)}%</span>
                  </div>
                  <Progress 
                    value={progressToNextLevel} 
                    className="h-2 bg-slate-700"
                  />
                  <div className="text-xs text-gray-500">
                    {experiencePoints} / {nextLevelXP} XP
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm text-gray-400 mb-1">Joined</div>
                <div className="text-purple-300 font-medium">{userData.joinDate}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Memes Created', value: userData.memesUploaded, icon: BarChart3, color: 'text-purple-400' },
            { label: 'Total Votes', value: totalVotesReceived, icon: TrendingUp, color: 'text-cyan-400' },
            { label: 'Avg Votes', value: averageVotesPerMeme, icon: Star, color: 'text-fuchsia-400' },
            { label: 'Achievements', value: `${unlockedAchievements}/${achievements.length}`, icon: Trophy, color: 'text-yellow-400' }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-slate-800/30 border-purple-500/20 hover:border-cyan-500/30 transition-all duration-300">
                <CardContent className="p-4 text-center">
                  <Icon size={24} className={`mx-auto mb-2 ${stat.color}`} />
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Tabs */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger 
              value="stats"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
            >
              Statistics
            </TabsTrigger>
            <TabsTrigger 
              value="achievements"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
            >
              Achievements
            </TabsTrigger>
            <TabsTrigger 
              value="memes"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
            >
              My Memes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="stats" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/30 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-purple-300">Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Success Rate</span>
                    <span className="text-cyan-400">{averageVotesPerMeme > 10 ? 'High' : averageVotesPerMeme > 5 ? 'Medium' : 'Growing'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Best Performing Meme</span>
                    <span className="text-purple-400">{topMeme?.votes || 0} votes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Arena Rank</span>
                    <span className="text-fuchsia-400">Coming Soon</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/30 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-cyan-300">Activity Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Joined the Arena on {userData.joinDate}</span>
                    </div>
                    {userData.memesUploaded > 0 && (
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                        <span className="text-gray-300 text-sm">Created {userData.memesUploaded} amazing memes</span>
                      </div>
                    )}
                    {totalVotesReceived > 0 && (
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-fuchsia-400 rounded-full"></div>
                        <span className="text-gray-300 text-sm">Earned {totalVotesReceived} community votes</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                const progressPercentage = (achievement.progress / achievement.maxProgress) * 100;
                
                return (
                  <Card 
                    key={achievement.id}
                    className={`border transition-all duration-300 ${
                      achievement.unlocked 
                        ? 'bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border-purple-500/40' 
                        : 'bg-slate-800/20 border-slate-600/30'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`p-2 rounded-lg ${
                          achievement.unlocked 
                            ? 'bg-gradient-to-r from-purple-600 to-cyan-600' 
                            : 'bg-slate-700'
                        }`}>
                          <Icon size={20} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-semibold ${
                            achievement.unlocked ? 'text-white' : 'text-gray-400'
                          }`}>
                            {achievement.name}
                          </h3>
                          <p className="text-sm text-gray-500">{achievement.description}</p>
                        </div>
                        {achievement.unlocked && (
                          <Badge className="bg-gradient-to-r from-yellow-500 to-amber-500 text-black">
                            ✓
                          </Badge>
                        )}
                      </div>
                      
                      {!achievement.unlocked && (
                        <div className="space-y-1">
                          <Progress 
                            value={progressPercentage} 
                            className="h-2 bg-slate-700"
                          />
                          <div className="text-xs text-gray-500 text-right">
                            {achievement.progress} / {achievement.maxProgress}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="memes" className="mt-6">
            {userMemes.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {userMemes.map((meme) => {
                  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
                  
                  const handleDelete = () => {
                    if (onDelete) {
                      onDelete(meme.id);
                      setShowDeleteConfirm(false);
                    }
                  };
                  
                  return (
                    <React.Fragment key={meme.id}>
                      <Card className="bg-slate-800/30 border-purple-500/20 relative group">
                        <CardContent className="p-4">
                          <div className="relative">
                            <img
                              src={meme.imageUrl}
                              alt={meme.caption}
                              className="w-full h-40 object-cover rounded-lg mb-3 cursor-pointer hover:opacity-80 transition-opacity"
                              onClick={() => {
                                setSelectedMeme(meme);
                                setIsMemeDialogOpen(true);
                              }}
                            />
                            {onDelete && (
                              <Button
                                variant="destructive"
                                size="sm"
                                className="absolute top-2 right-2 p-2 rounded-lg backdrop-blur-md bg-red-500/30 text-red-300 hover:bg-red-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                onClick={() => setShowDeleteConfirm(true)}
                              >
                                <Trash2 size={16} />
                              </Button>
                            )}
                          </div>
                          <h3 className="font-medium text-white mb-2">{meme.caption}</h3>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-400">{meme.uploadDate}</span>
                            <Badge className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white">
                              {meme.votes} votes
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Delete Confirmation Dialog */}
                      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                        <DialogContent className="sm:max-w-md bg-slate-900 border-red-500/30">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-red-400">
                              Delete Meme
                            </DialogTitle>
                          </DialogHeader>
                          <div className="py-4">
                            <p className="text-gray-300">Are you sure you want to delete this meme? This action cannot be undone.</p>
                          </div>
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                              Cancel
                            </Button>
                            <Button variant="destructive" onClick={handleDelete}>
                              Delete
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </React.Fragment>
                  );
                })}
              </div>
            ) : (
              <Card className="bg-slate-800/30 border-purple-500/20">
                <CardContent className="p-8 text-center">
                  <BarChart3 size={48} className="mx-auto text-gray-500 mb-4" />
                  <h3 className="text-lg font-medium text-gray-400 mb-2">No memes yet!</h3>
                  <p className="text-gray-500">Upload your first meme to see it here.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
        
        {/* Meme Detail Dialog */}
        <Dialog open={isMemeDialogOpen} onOpenChange={setIsMemeDialogOpen}>
          <DialogContent className="sm:max-w-2xl md:max-w-4xl bg-slate-900 border-purple-500/30">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-purple-300">
                {selectedMeme?.caption}
              </DialogTitle>
            </DialogHeader>
            
            {selectedMeme && (
              <div className="mt-4">
                <div className="relative">
                  <img
                    src={selectedMeme.imageUrl}
                    alt={selectedMeme.caption}
                    className="w-full max-h-96 object-contain rounded-lg"
                  />
                </div>
                
                <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <User size={16} />
                      <span>{selectedMeme.author}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{selectedMeme.uploadDate}</span>
                    </span>
                  </div>
                  <Badge className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white">
                    {selectedMeme.votes} votes
                  </Badge>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </motion.div>
    </div>
  );
}