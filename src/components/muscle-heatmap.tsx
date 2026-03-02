"use client"

import React from 'react';
import { cn } from "@/lib/utils";

interface MuscleHeatmapProps {
  muscleLoads: Record<string, number>; // Group name to percentage (0-100)
  className?: string;
}

export function MuscleHeatmap({ muscleLoads, className }: MuscleHeatmapProps) {
  // Simplified SVG map of human muscle groups
  // In a production app, this would be a detailed SVG with paths for each muscle
  const getIntensityColor = (load: number = 0) => {
    if (load === 0) return 'fill-muted/20';
    if (load < 30) return 'fill-primary/40';
    if (load < 60) return 'fill-primary/70';
    return 'fill-accent';
  };

  return (
    <div className={cn("relative flex flex-col items-center justify-center p-4", className)}>
      <svg
        viewBox="0 0 200 400"
        className="w-full h-auto max-h-[400px] muscle-heatmap-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Simplified Human Silhouette - Front */}
        <g id="body-front">
          {/* Head */}
          <circle cx="100" cy="30" r="20" className="fill-muted/10" />
          
          {/* Torso / Pectorals */}
          <rect x="75" y="60" width="50" height="40" rx="5" className={getIntensityColor(muscleLoads['Pectoral'])} />
          
          {/* Abdominals */}
          <rect x="80" y="105" width="40" height="45" rx="5" className={getIntensityColor(muscleLoads['Abdominals'])} />
          
          {/* Deltoids (Shoulders) */}
          <circle cx="70" cy="75" r="12" className={getIntensityColor(muscleLoads['Deltoids'])} />
          <circle cx="130" cy="75" r="12" className={getIntensityColor(muscleLoads['Deltoids'])} />
          
          {/* Biceps */}
          <rect x="55" y="90" width="12" height="30" rx="4" className={getIntensityColor(muscleLoads['Biceps'])} />
          <rect x="133" y="90" width="12" height="30" rx="4" className={getIntensityColor(muscleLoads['Biceps'])} />
          
          {/* Forearms */}
          <rect x="52" y="125" width="10" height="35" rx="3" className={getIntensityColor(muscleLoads['Forearms'])} />
          <rect x="138" y="125" width="10" height="35" rx="3" className={getIntensityColor(muscleLoads['Forearms'])} />
          
          {/* Quads */}
          <rect x="78" y="160" width="20" height="60" rx="5" className={getIntensityColor(muscleLoads['Quadriceps'])} />
          <rect x="102" y="160" width="20" height="60" rx="5" className={getIntensityColor(muscleLoads['Quadriceps'])} />
          
          {/* Calves */}
          <rect x="80" y="230" width="16" height="45" rx="4" className={getIntensityColor(muscleLoads['Calves'])} />
          <rect x="104" y="230" width="16" height="45" rx="4" className={getIntensityColor(muscleLoads['Calves'])} />
        </g>
      </svg>
      
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs w-full">
        {Object.entries(muscleLoads).map(([muscle, load]) => (
          <div key={muscle} className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", getIntensityColor(load))} />
            <span className="text-muted-foreground">{muscle}: <span className="text-foreground font-semibold">{load}%</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}