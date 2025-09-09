import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent } from './ui/card';
import { Upload, Image as ImageIcon, Sparkles, Link, X, Camera } from 'lucide-react';
import type { Meme } from '../App';

interface UploadMemeProps {
  onAddMeme: (meme: Omit<Meme, 'id' | 'votes' | 'uploadDate'>) => void;
  user: string;
}

export function UploadMeme({ onAddMeme, user }: UploadMemeProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('file');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImageUrl(previewUrl);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const clearImage = () => {
    setSelectedFile(null);
    setImageUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!imageUrl.trim() && !selectedFile) || !caption.trim()) return;

    setIsSubmitting(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let finalImageUrl = imageUrl;
    
    // If file upload, use the actual file preview URL instead of a random image
    if (selectedFile && uploadMethod === 'file') {
      // Use the actual preview URL we created earlier
      finalImageUrl = imageUrl;
    }
    
    onAddMeme({
      imageUrl: finalImageUrl.trim(),
      caption: caption.trim(),
      author: user
    });
    
    // Reset form
    setImageUrl('');
    setCaption('');
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Upload Your Meme
        </h1>
        <p className="text-gray-400">Share your creation with the cyberpunk arena</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-cyan-500/30 transition-all duration-300"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Upload Method Tabs */}
          <div className="space-y-4">
            <Label className="text-purple-300 font-medium">Choose Upload Method</Label>
            <Tabs value={uploadMethod} onValueChange={(value) => setUploadMethod(value as 'url' | 'file')} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-slate-900/60">
                <TabsTrigger 
                  value="file" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                >
                  <Camera size={16} className="mr-2" />
                  Upload File
                </TabsTrigger>
                <TabsTrigger 
                  value="url"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                >
                  <Link size={16} className="mr-2" />
                  Image URL
                </TabsTrigger>
              </TabsList>

              <TabsContent value="file" className="mt-4">
                {/* File Upload Area */}
                <div className="space-y-4">
                  <div
                    className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 cursor-pointer ${
                      dragActive 
                        ? 'border-cyan-400 bg-cyan-500/10' 
                        : imageUrl 
                        ? 'border-green-500/50 bg-green-500/10' 
                        : 'border-purple-500/50 hover:border-cyan-400/70 hover:bg-purple-500/5'
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileInputChange}
                      className="hidden"
                    />
                    
                    {!imageUrl ? (
                      <div className="space-y-4">
                        <Upload size={48} className="mx-auto text-purple-400" />
                        <div>
                          <p className="text-lg font-medium text-purple-300">
                            {dragActive ? 'Drop your meme here!' : 'Click to upload or drag & drop'}
                          </p>
                          <p className="text-sm text-gray-400 mt-1">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-2 text-green-400">
                          <Upload size={20} />
                          <span>Image selected! Click to change</span>
                        </div>
                        {selectedFile && (
                          <p className="text-sm text-gray-400">{selectedFile.name}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="url" className="mt-4">
                {/* URL Input */}
                <div className="space-y-2">
                  <Label htmlFor="imageUrl" className="text-purple-300 font-medium">
                    Image URL
                  </Label>
                  <div className="relative">
                    <Input
                      id="imageUrl"
                      type="url"
                      placeholder="https://example.com/your-meme.jpg"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="bg-slate-900/60 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-500 pl-10 transition-all duration-300 focus:shadow-lg focus:shadow-cyan-500/20"
                      required={uploadMethod === 'url'}
                    />
                    <ImageIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                    
                    {/* Glowing border effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-md opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Image Preview */}
          {imageUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-lg overflow-hidden border border-purple-500/30 group"
            >
              <img
                src={imageUrl}
                alt="Preview"
                className="w-full h-48 object-cover"
                onError={() => {
                  if (uploadMethod === 'url') {
                    setImageUrl('');
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              
              {/* Remove button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clearImage();
                }}
                className="absolute top-2 right-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 hover:text-red-300 rounded-full p-1.5 transition-all duration-200 opacity-0 group-hover:opacity-100"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}

          {/* Caption Input */}
          <div className="space-y-2">
            <Label htmlFor="caption" className="text-purple-300 font-medium">
              Caption
            </Label>
            <div className="relative">
              <Textarea
                id="caption"
                placeholder="Add a witty caption that will make people vote..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={3}
                className="bg-slate-900/60 border-purple-500/30 focus:border-cyan-400 text-white placeholder-gray-500 resize-none transition-all duration-300 focus:shadow-lg focus:shadow-cyan-500/20"
                required
              />
              
              {/* Glowing border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-md opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
            
            <div className="text-right text-sm text-gray-500">
              {caption.length}/280
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={(!imageUrl.trim() && !selectedFile) || !caption.trim() || isSubmitting}
            className="w-full group relative overflow-hidden bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white py-3 font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Uploading to Arena...</span>
                </>
              ) : (
                <>
                  <Upload size={18} />
                  <span>Launch into Arena</span>
                  <Sparkles size={18} className="group-hover:animate-pulse" />
                </>
              )}
            </span>
            
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Button>
        </form>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 bg-slate-800/30 backdrop-blur-sm rounded-lg p-4 border border-purple-500/20"
      >
        <h3 className="text-purple-300 font-semibold mb-2">Pro Tips for Maximum Votes:</h3>
        <ul className="text-gray-400 text-sm space-y-1">
          <li>• Use high-quality, clear images</li>
          <li>• Keep captions witty and relatable</li>
          <li>• Time your uploads when the arena is most active</li>
          <li>• Original content performs better than reposts</li>
        </ul>
      </motion.div>
    </div>
  );
}