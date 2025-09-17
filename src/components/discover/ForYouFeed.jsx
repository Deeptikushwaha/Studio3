import React from 'react';
import FullPostCard from './FullPostCard';
import { Loader2 } from 'lucide-react';

export default function ForYouFeed({ posts, loading }) {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="w-8 h-8 text-gray-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-8">
      {posts.map(post => (
        <FullPostCard key={post.id} post={post} />
      ))}
    </div>
  );
}