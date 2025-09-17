import React from 'react';
import { Heart, Bookmark, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

export default function FullPostCard({ post }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-center space-x-4 p-4">
          <Avatar>
            <AvatarImage src={post.artist_avatar} alt={post.artist_name} />
            <AvatarFallback>{post.artist_name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-gray-900">{post.artist_name}</p>
            <p className="text-xs text-gray-500">{post.category}</p>
          </div>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="p-0">
          <img src={post.image_url} alt={post.title} className="w-full h-auto object-contain bg-gray-100" />
        </CardContent>

        <CardFooter className="p-4 flex flex-col items-start space-y-3">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="group">
                <Heart className="w-6 h-6 text-gray-600 group-hover:text-red-500 transition-colors" />
              </Button>
              <Button variant="ghost" size="icon">
                <MessageCircle className="w-6 h-6 text-gray-600" />
              </Button>
              <Button variant="ghost" size="icon">
                <Share2 className="w-6 h-6 text-gray-600" />
              </Button>
            </div>
            <Button variant="ghost" size="icon" className="group">
              <Bookmark className="w-6 h-6 text-gray-600 group-hover:text-black transition-colors" />
            </Button>
          </div>
          
          <div>
            <p className="font-semibold text-sm">{post.like_count.toLocaleString()} likes</p>
          </div>
          
          <div>
            <p className="text-sm">
              <span className="font-semibold mr-2">{post.artist_name}</span>
              {post.title}
            </p>
            {post.description && <p className="text-gray-600 text-sm mt-1 line-clamp-2" dangerouslySetInnerHTML={{ __html: post.description }}></p>}
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <Badge key={tag} variant="outline">#{tag}</Badge>
              ))}
            </div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}