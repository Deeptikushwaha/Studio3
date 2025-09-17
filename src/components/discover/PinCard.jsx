import React, { useState } from "react";
import { Heart, Bookmark, Share2, Download, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function PinCard({ post }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      className="group relative bg-gray-200 rounded-2xl overflow-hidden shadow-sm"
      whileHover={{ y: -2 }}
    >
      <img
        src={post.image_url}
        alt={post.title}
        className={`w-full object-cover transition-opacity duration-500 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ aspectRatio: 'auto' }}
        onLoad={() => setImageLoaded(true)}
      />
      
      {!imageLoaded && (
        <div className="w-full h-80 bg-gray-200 animate-pulse"></div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-4 h-full flex flex-col justify-between">
          {/* Top actions */}
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="bg-black/50 text-white border-0 text-xs">{post.category}</Badge>
            <Button className="bg-red-600 hover:bg-red-700 h-9 px-4 rounded-full">
              Save
            </Button>
          </div>

          {/* Bottom actions */}
          <div className="flex items-center justify-between">
            <a 
              href={post.tutorial_link || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-white/90 hover:bg-white text-black px-3 py-1.5 rounded-full text-sm font-medium transition-colors truncate"
              onClick={(e) => e.stopPropagation()}
            >
              <Download className="w-3 h-3 flex-shrink-0" />
              <span className="truncate max-w-[150px]">{post.artist_name}</span>
            </a>
            
            <div className="flex items-center space-x-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white"
                onClick={(e) => e.stopPropagation()}
              >
                <Share2 className="w-4 h-4 text-black" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreHorizontal className="w-4 h-4 text-black" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent onClick={(e) => e.stopPropagation()}>
                  <DropdownMenuItem>Download image</DropdownMenuItem>
                  <DropdownMenuItem>Report Pin</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}