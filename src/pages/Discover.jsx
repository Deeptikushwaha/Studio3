import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

import DiscoverSidebarNav from "../components/discover/DiscoverSidebarNav";
import SearchBar from "../components/discover/SearchBar";
import PinCard from "../components/discover/PinCard";
import ForYouFeed from "../components/discover/ForYouFeed";
import CreatePostForm from "../components/discover/CreatePostForm";
import { mockPosts } from "@/services/dataService";

export default function Discover() {
  const [posts] = useState(mockPosts);
  const [loading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("explore"); // 'for-you', 'explore', 'create'
  
  // Masonry grid state
  const [columns, setColumns] = useState(4);
  const [masonry, setMasonry] = useState([[], [], [], []]);
  
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) setColumns(2);
      else if (width < 1024) setColumns(3);
      else if (width < 1536) setColumns(4);
      else setColumns(5);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredPosts = posts.filter(post => {
    return !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      post.artist_name?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  useEffect(() => {
    if (activeView === 'explore') {
      const newMasonry = Array.from({ length: columns }, () => []);
      filteredPosts.forEach((post, index) => {
        newMasonry[index % columns].push(post);
      });
      setMasonry(newMasonry);
    }
  }, [filteredPosts, columns, activeView]);

  const handlePostCreated = () => {
    // In a real app, this would reload posts from the API
    // For now, we'll just switch back to explore view
    setActiveView('explore');
  };

  const loadingSkeletons = [
    'h-64', 'h-80', 'h-72', 'h-96', 'h-56', 'h-80', 'h-64', 'h-72',
    'h-96', 'h-64', 'h-80', 'h-56', 'h-72', 'h-64', 'h-96', 'h-80'
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'for-you':
        return <ForYouFeed posts={filteredPosts} loading={loading} />;
      case 'create':
        return <CreatePostForm onPostCreated={handlePostCreated} />;
      case 'explore':
      default:
        return (
          <>
            {loading ? (
              <div 
                className="grid gap-4"
                style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
              >
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <div key={colIndex} className="space-y-4">
                    {loadingSkeletons
                      .filter((_, i) => i % columns === colIndex)
                      .map((height, i) => (
                        <div key={i} className="animate-pulse">
                          <div className={`bg-gray-200 rounded-2xl ${height}`}></div>
                        </div>
                      ))}
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div 
                  className="grid gap-4"
                  style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
                >
                  {masonry.map((column, columnIndex) => (
                    <div key={columnIndex} className="space-y-4">
                      {column.map((post, index) => (
                        <motion.div
                          key={post.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ 
                            duration: 0.6, 
                            delay: (columnIndex * 0.1) + (index * 0.05),
                            ease: "easeOut"
                          }}
                        >
                          <PinCard post={post} />
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>

                {!loading && filteredPosts.length === 0 && (
                  <motion.div 
                    className="text-center py-16 col-span-full"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.div 
                      className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <Search className="w-8 h-8 text-gray-400" />
                    </motion.div>
                    <motion.h3 
                      className="text-xl font-semibold text-gray-900 mb-2"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      No posts found
                    </motion.h3>
                    <motion.p 
                      className="text-gray-500"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      Try adjusting your search
                    </motion.p>
                  </motion.div>
                )}
              </>
            )}
          </>
        );
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar with Scroll Animation */}
      <motion.aside 
        className="w-64 flex-shrink-0 bg-white border-r border-gray-100 p-6 space-y-8"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1 
          className="text-2xl font-bold text-gray-900 px-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Discover
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <DiscoverSidebarNav
            activeView={activeView}
            setActiveView={setActiveView}
          />
        </motion.div>
      </motion.aside>

      {/* Main Content with Scroll Animation */}
      <motion.main 
        className="flex-1 overflow-y-auto bg-gray-50/50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="p-6 lg:p-8">
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {activeView !== 'create' && (
              <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                className="max-w-xl"
              />
            )}
          </motion.div>
          {renderContent()}
        </div>
      </motion.main>
    </div>
  );
}