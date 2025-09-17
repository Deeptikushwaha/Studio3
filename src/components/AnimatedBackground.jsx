import React from 'react';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Main gradient background */}
      <div className="absolute inset-0 animate-gradient-shift bg-gradient-to-br from-blue-50/30 via-blue-100/20 to-blue-200/10" />
      
      {/* Secondary gradient overlay */}
      <div className="absolute inset-0 animate-gradient-shift-2 bg-gradient-radial from-blue-200/5 via-blue-100/3 to-transparent" />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-1/4 left-1/4 w-20 h-20 animate-float-1">
        <div className="triangle-orange opacity-60" />
      </div>
      
      <div className="absolute top-1/3 right-1/4 w-16 h-16 animate-float-2">
        <div className="triangle-orange-small opacity-40" />
      </div>
      
      <div className="absolute bottom-1/4 left-1/3 w-12 h-12 animate-float-3">
        <div className="triangle-orange-small opacity-50" />
      </div>
      
      <div className="absolute top-1/2 right-1/3 w-24 h-24 animate-rotate-float-1">
        <div className="triangle-orange opacity-30" />
      </div>
      
      <div className="absolute bottom-1/3 right-1/4 w-18 h-18 animate-rotate-float-2">
        <div className="triangle-orange-small opacity-35" />
      </div>
      
      {/* Additional floating elements */}
      <div className="absolute top-1/6 left-1/2 w-8 h-8 animate-small-float-1">
        <div className="triangle-orange-small opacity-25" />
      </div>
      
      <div className="absolute bottom-1/6 left-1/6 w-6 h-6 animate-small-float-2">
        <div className="triangle-orange-small opacity-30" />
      </div>
      
      <div className="absolute top-2/3 right-1/6 w-10 h-10 animate-small-rotate-float">
        <div className="triangle-orange-small opacity-20" />
      </div>
      
      {/* Pulse elements */}
      <div className="absolute top-1/2 left-1/2 w-32 h-32 animate-pulse-1">
        <div className="w-full h-full rounded-full bg-blue-200/10" />
      </div>
      
      <div className="absolute top-1/4 right-1/2 w-24 h-24 animate-pulse-2">
        <div className="w-full h-full rounded-full bg-blue-300/8" />
      </div>
    </div>
  );
}
