"use client"

import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";

export function MediaPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  return (
    <Card className="fixed bottom-6 right-6 w-80 glass-morphism p-4 shadow-2xl z-50 border-primary/20">
      <div className="flex items-center gap-4 mb-3">
        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center animate-pulse-subtle">
          <Music2 className="text-accent h-6 w-6" />
        </div>
        <div className="flex-1 overflow-hidden">
          <h4 className="text-sm font-bold truncate">Phonk Workout Mix 2024</h4>
          <p className="text-xs text-muted-foreground truncate">Spotify • Playing Now</p>
        </div>
      </div>

      <div className="space-y-3">
        <Slider 
          value={[progress]} 
          onValueChange={(v) => setProgress(v[0])} 
          max={100} 
          step={1} 
          className="h-1" 
        />
        
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-accent">
            <SkipBack className="h-4 w-4" />
          </Button>
          
          <Button 
            onClick={() => setIsPlaying(!isPlaying)} 
            className="h-10 w-10 rounded-full bg-primary hover:bg-accent text-primary-foreground transition-all duration-300 transform hover:scale-105"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}
          </Button>

          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-accent">
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
          <Volume2 className="h-3 w-3" />
          <Slider defaultValue={[70]} max={100} step={1} className="h-1" />
        </div>
      </div>
    </Card>
  );
}