"use client"

import React from 'react';
import { cn } from "@/lib/utils";

interface MuscleHeatmapProps {
  muscleLoads: Record<string, number>; // Group name to percentage (0-100)
  className?: string;
}

export function MuscleHeatmap({ muscleLoads, className }: MuscleHeatmapProps) {
  const getIntensityColor = (load: number = 0) => {
    if (load === 0) return 'fill-muted/20 stroke-border/30';
    if (load < 30) return 'fill-primary/30 stroke-primary/50';
    if (load < 60) return 'fill-primary/60 stroke-primary/80';
    if (load < 85) return 'fill-accent/70 stroke-accent/90';
    return 'fill-accent animate-pulse-subtle stroke-accent';
  };

  // Helper to get load value safely
  const getLoad = (name: string) => muscleLoads[name] || 0;

  return (
    <div className={cn("w-full flex flex-col items-center gap-8 py-4", className)}>
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-2xl">
        
        {/* Front View */}
        <div className="flex flex-col items-center gap-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Vista Frontal</span>
          <svg viewBox="0 0 200 450" className="w-40 md:w-48 h-auto drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            <g className="transition-all duration-500">
              {/* Head & Neck */}
              <path d="M100 20 c-10 0-15 5-15 15 s5 15 15 15 s15-5 15-15 s-5-15-15-15" className="fill-muted/10 stroke-border/20" />
              
              {/* Traps (Front) */}
              <path d="M85 50 q15-5 30 0 l5 10 h-40 z" className={getIntensityColor(getLoad('Traps'))} />
              
              {/* Pectorals */}
              <path d="M100 70 m-5 0 h-25 q-15 0-15 20 q0 15 15 15 h25 z" className={getIntensityColor(getLoad('Pectoral'))} />
              <path d="M100 70 m5 0 h 25 q 15 0 15 20 q 0 15 -15 15 h -25 z" className={getIntensityColor(getLoad('Pectoral'))} />
              
              {/* Deltoids (Front) */}
              <path d="M60 70 q-15 5-15 25 q0 10 10 10 l5-10 z" className={getIntensityColor(getLoad('Deltoids'))} />
              <path d="M140 70 q15 5 15 25 q0 10-10 10 l-5-10 z" className={getIntensityColor(getLoad('Deltoids'))} />
              
              {/* Abdominals */}
              <path d="M85 105 h30 v60 h-30 z" className={getIntensityColor(getLoad('Abdominals'))} />
              
              {/* Biceps */}
              <path d="M48 105 q-10 15-5 45 l12-5 q-5-20 0-40 z" className={getIntensityColor(getLoad('Biceps'))} />
              <path d="M152 105 q10 15 5 45 l-12-5 q 5-20 0-40 z" className={getIntensityColor(getLoad('Biceps'))} />
              
              {/* Forearms (Front) */}
              <path d="M43 155 q-5 20 2 50 l10-2 q-5-25-2-48 z" className={getIntensityColor(getLoad('Forearms'))} />
              <path d="M157 155 q 5 20 -2 50 l-10-2 q 5-25 2-48 z" className={getIntensityColor(getLoad('Forearms'))} />
              
              {/* Quadriceps */}
              <path d="M78 185 q-15 40 5 100 l17-5 q-10-50 0-95 z" className={getIntensityColor(getLoad('Quadriceps'))} />
              <path d="M122 185 q 15 40 -5 100 l-17-5 q 10-50 0-95 z" className={getIntensityColor(getLoad('Quadriceps'))} />
              
              {/* Calves (Front) */}
              <path d="M83 300 q-10 30 2 70 l12-2 q-5-40-2-68 z" className={getIntensityColor(getLoad('Calves'))} />
              <path d="M117 300 q 10 30 -2 70 l-12-2 q 5-40 2-68 z" className={getIntensityColor(getLoad('Calves'))} />
            </g>
          </svg>
        </div>

        {/* Back View */}
        <div className="flex flex-col items-center gap-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Vista Trasera</span>
          <svg viewBox="0 0 200 450" className="w-40 md:w-48 h-auto drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            <g className="transition-all duration-500">
              {/* Head & Neck */}
              <path d="M100 20 c-10 0-15 5-15 15 s5 15 15 15 s15-5 15-15 s-5-15-15-15" className="fill-muted/10 stroke-border/20" />
              
              {/* Upper Back / Traps */}
              <path d="M75 55 q25-10 50 0 l10 35 l-35 15 l-35-15 z" className={getIntensityColor(getLoad('Traps'))} />
              
              {/* Lats */}
              <path d="M100 100 m-5 0 h-30 q-15 15-10 45 l35-10 z" className={getIntensityColor(getLoad('Lats'))} />
              <path d="M100 100 m 5 0 h 30 q 15 15 10 45 l-35-10 z" className={getIntensityColor(getLoad('Lats'))} />
              
              {/* Lower Back */}
              <path d="M85 145 h30 v25 h-30 z" className={getIntensityColor(getLoad('Lower Back'))} />
              
              {/* Triceps */}
              <path d="M48 100 q-8 20 0 50 l12-5 q-8-25-2-45 z" className={getIntensityColor(getLoad('Triceps'))} />
              <path d="M152 100 q 8 20 0 50 l-12-5 q 8-25 2-45 z" className={getIntensityColor(getLoad('Triceps'))} />
              
              {/* Glutes */}
              <path d="M75 175 q0 30 25 30 h0 q25 0 25-30 z" className={getIntensityColor(getLoad('Glutes'))} />
              <path d="M100 175 q0 30 25 30 h0 q25 0 25-30 z" className={getIntensityColor(getLoad('Glutes'))} />
              
              {/* Hamstrings */}
              <path d="M78 210 q-10 40 5 90 l17-5 q-10-50 0-85 z" className={getIntensityColor(getLoad('Hamstrings'))} />
              <path d="M122 210 q 10 40 -5 90 l-17-5 q 10-50 0-85 z" className={getIntensityColor(getLoad('Hamstrings'))} />
              
              {/* Calves (Back) */}
              <path d="M80 305 q-15 35 5 75 l14-5 q-12-40-5-70 z" className={getIntensityColor(getLoad('Calves'))} />
              <path d="M120 305 q 15 35 -5 75 l-14-5 q 12-40 5-70 z" className={getIntensityColor(getLoad('Calves'))} />
            </g>
          </svg>
        </div>
      </div>
      
      {/* Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 w-full border-t border-border/50 pt-6">
        {Object.entries(muscleLoads).filter(([, load]) => load > 0).map(([muscle, load]) => (
          <div key={muscle} className="flex items-center gap-2 group cursor-help">
            <div className={cn("w-2 h-2 rounded-full transition-transform group-hover:scale-125", getIntensityColor(load))} />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase font-bold">{muscle}</span>
              <span className="text-xs font-mono">{load}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
