import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, Compass, PlusSquare } from 'lucide-react';

export default function DiscoverSidebarNav({ activeView, setActiveView }) {
  const navItems = [
    { id: 'for-you', name: 'For You', icon: Home },
    { id: 'explore', name: 'Explore', icon: Compass },
    { id: 'create', name: 'Create', icon: PlusSquare },
  ];

  return (
    <nav className="flex flex-col space-y-2">
      {navItems.map((item) => (
        <Button
          key={item.id}
          variant={activeView === item.id ? 'default' : 'ghost'}
          className={`w-full justify-start h-11 px-4 ${
            activeView === item.id
              ? 'bg-gray-900 text-white shadow'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          }`}
          onClick={() => setActiveView(item.id)}
        >
          <item.icon className="w-5 h-5 mr-3" />
          <span className="font-medium text-sm">{item.name}</span>
        </Button>
      ))}
    </nav>
  );
}