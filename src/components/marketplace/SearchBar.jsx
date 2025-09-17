import React from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SearchBar({ searchQuery, setSearchQuery, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center space-x-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search for creative tools, art supplies, materials..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 py-4 text-lg border-0 bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
          />
        </div>
        <Button
          variant="outline"
          size="icon"
          className="w-12 h-12 bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl hover:bg-white"
        >
          <Filter className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}