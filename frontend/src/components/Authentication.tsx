import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { User, Lock, Eye, EyeOff, Mail, Shield, Zap } from 'lucide-react';

interface AuthenticationProps {
  onLogin: (username: string, userData: UserData) => void;
  onClose: () => void;
}

interface UserData {
  username: string;
  email: string;
  joinDate: string;
  level: number;
  memesUploaded: number;
  totalVotes: number;
}

interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  auth?: string;
}

export function Authentication({ onLogin, onClose }: AuthenticationProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (isLogin: boolean = false): boolean => {
    const newErrors: FormErrors = {};

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, and underscores';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!isLogin && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      // Email validation for registration
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }

      // Confirm password validation
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm(true)) return;

    setIsLoading(true);
    setErrors({});

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simple mock authentication
    if (formData.username === 'demo' && formData.password === 'password') {
      const userData: UserData = {
        username: formData.username,
        email: 'demo@memearena.com',
        joinDate: '2025-01-01',
        level: 5,
        memesUploaded: 12,
        totalVotes: 248
      };
      // Store user data in localStorage for persistence
      localStorage.setItem('memeArenaUser', formData.username);
      localStorage.setItem('memeArenaUserData', JSON.stringify(userData));
      onLogin(formData.username, userData);
    } else {
      setErrors({ auth: 'Invalid username or password. Try "demo" / "password"' });
    }

    setIsLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm(false)) return;

    setIsLoading(true);
    setErrors({});

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock successful registration
    const userData: UserData = {
      username: formData.username,
      email: formData.email,
      joinDate: new Date().toISOString().split('T')[0],
      level: 1,
      memesUploaded: 0,
      totalVotes: 0
    };

    // Store user data in localStorage for persistence
    localStorage.setItem('memeArenaUser', formData.username);
    localStorage.setItem('memeArenaUserData', JSON.stringify(userData));
    
    onLogin(formData.username, userData);
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card className="bg-slate-900/95 border-purple-500/50 backdrop-blur-md shadow-2xl shadow-purple-500/20">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Join the Arena
            </CardTitle>
            <CardDescription className="text-gray-400">
              Enter the cyberpunk battleground
            </CardDescription>
            
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-200 transition-colors"
            >
              ×
            </button>
          </CardHeader>
          
          <CardContent>
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'login' | 'register')} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-800/50">
                <TabsTrigger 
                  value="login" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger 
                  value="register"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                >
                  Register
                </TabsTrigger>
              </TabsList>

              {errors.auth && (
                <Alert className="mb-4 border-red-500/50 bg-red-500/10">
                  <Shield className="h-4 w-4" />
                  <AlertDescription className="text-red-400">
                    {errors.auth}
                  </AlertDescription>
                </Alert>
              )}

              <TabsContent value="login" className="mt-0">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-username" className="text-purple-300">Username</Label>
                    <div className="relative">
                      <Input
                        id="login-username"
                        type="text"
                        placeholder="Enter your username"
                        value={formData.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        className={`bg-slate-800/80 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-400 pl-10 ${
                          errors.username ? 'border-red-500/50' : ''
                        }`}
                        disabled={isLoading}
                      />
                      <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                    </div>
                    {errors.username && <p className="text-red-400 text-sm">{errors.username}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-purple-300">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className={`bg-slate-800/80 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-400 pl-10 pr-10 ${
                          errors.password ? 'border-red-500/50' : ''
                        }`}
                        disabled={isLoading}
                      />
                      <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white py-2.5 font-semibold disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Authenticating...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Zap size={18} />
                        <span>Enter Arena</span>
                      </div>
                    )}
                  </Button>

                  <div className="text-center text-sm text-gray-400 mt-4">
                    Demo credentials: <span className="text-purple-400">demo</span> / <span className="text-cyan-400">password</span>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="register" className="mt-0">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-username" className="text-purple-300">Username</Label>
                    <div className="relative">
                      <Input
                        id="register-username"
                        type="text"
                        placeholder="Choose a username"
                        value={formData.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        className={`bg-slate-800/80 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-400 pl-10 ${
                          errors.username ? 'border-red-500/50' : ''
                        }`}
                        disabled={isLoading}
                      />
                      <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                    </div>
                    {errors.username && <p className="text-red-400 text-sm">{errors.username}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="text-purple-300">Email</Label>
                    <div className="relative">
                      <Input
                        id="register-email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`bg-slate-800/80 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-400 pl-10 ${
                          errors.email ? 'border-red-500/50' : ''
                        }`}
                        disabled={isLoading}
                      />
                      <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                    </div>
                    {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-purple-300">Password</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className={`bg-slate-800/80 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-400 pl-10 pr-10 ${
                          errors.password ? 'border-red-500/50' : ''
                        }`}
                        disabled={isLoading}
                      />
                      <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password" className="text-purple-300">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className={`bg-slate-800/80 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-400 pl-10 pr-10 ${
                          errors.confirmPassword ? 'border-red-500/50' : ''
                        }`}
                        disabled={isLoading}
                      />
                      <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-400 text-sm">{errors.confirmPassword}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white py-2.5 font-semibold disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Creating Account...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Zap size={18} />
                        <span>Join Arena</span>
                      </div>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}