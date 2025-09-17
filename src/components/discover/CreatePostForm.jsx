import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Loader2, CheckCircle } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toast } from 'sonner';
import { FileService, UserService } from '@/services/dataService';

export default function CreatePostForm({ onPostCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const postCategories = [
    "Illustration", "Photography", "3D Art", "Architecture", 
    "Graphic Design", "Fashion", "Crafts", "UI/UX", "Typography", "Art"
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !imageFile || !category) {
      toast.error('Please fill in all required fields (Title, Image, Category).');
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      // Upload file and get user info
      const { file_url } = await FileService.upload(imageFile);
      const currentUser = await UserService.me();
      
      // Mock post creation - simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Post created successfully!');
      
      setSuccess(true);
      setTitle('');
      setDescription('');
      setCategory('');
      setTags('');
      setImageFile(null);
      setImagePreview(null);
      
      if (onPostCreated) {
        onPostCreated();
      }

    } catch (error) {
      console.error("Error creating post:", error);
      toast.error('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(false), 3000); // Reset success state
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Showcase Your Work</CardTitle>
          <p className="text-gray-500">Share your latest creation with the Studio 3 community.</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700 mb-2">
                Upload Your Art*
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="mx-auto h-48 w-auto rounded-md" />
                  ) : (
                    <>
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500"
                        >
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <Input placeholder="Title*" value={title} onChange={(e) => setTitle(e.target.value)} required />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <ReactQuill theme="snow" value={description} onChange={setDescription} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select onValueChange={setCategory} value={category}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a Category*" />
                </SelectTrigger>
                <SelectContent>
                  {postCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input placeholder="Tags (comma-separated, e.g. digital art, fantasy)" value={tags} onChange={(e) => setTags(e.target.value)} />
            </div>
            
            <div className="flex justify-end">
              <Button type="submit" disabled={loading || success} className="w-full md:w-auto">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {success && <CheckCircle className="mr-2 h-4 w-4" />}
                {loading ? 'Publishing...' : success ? 'Published!' : 'Publish Post'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}