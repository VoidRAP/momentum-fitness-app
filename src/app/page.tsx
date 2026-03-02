"use client"

import React from 'react';
import { SidebarNav } from '@/components/sidebar-nav';
import { MuscleHeatmap } from '@/components/muscle-heatmap';
import { DashboardCharts } from '@/components/dashboard-charts';
import { MediaPlayer } from '@/components/media-player';
import { AIRecommendations } from '@/components/ai-recommendations';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Dumbbell, Heart, Flame, Calendar, Clock, ChevronRight } from "lucide-react";
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  const muscleLoads = {
    'Pectoral': 85,
    'Deltoids': 42,
    'Quadriceps': 12,
    'Triceps': 68,
    'Biceps': 25,
    'Lower Back': 15,
    'Traps': 30,
    'Abdominals': 45,
    'Lats': 20,
    'Glutes': 10,
    'Hamstrings': 5,
    'Calves': 8,
    'Forearms': 35
  };

  return (
    <div className="flex bg-background min-h-screen">
      <SidebarNav />
      
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Welcome back, Alex</h2>
            <p className="text-muted-foreground">You have 4 sessions left to reach your weekly goal.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button className="bg-primary hover:bg-accent text-primary-foreground font-semibold px-6 shadow-lg shadow-primary/20">
              <Dumbbell className="mr-2 h-4 w-4" /> Start Workout
            </Button>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-12 mb-8">
          {/* Quick Stats */}
          <Card className="md:col-span-3 bg-card border-border">
            <CardHeader className="p-4 pb-2">
              <CardDescription className="flex items-center text-xs font-semibold uppercase tracking-wider">
                <Activity className="h-3 w-3 mr-1 text-accent" /> Weekly Volume
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">15,100 kg</div>
              <p className="text-[10px] text-accent mt-1">+12% from last week</p>
            </CardContent>
          </Card>
          
          <Card className="md:col-span-3 bg-card border-border">
            <CardHeader className="p-4 pb-2">
              <CardDescription className="flex items-center text-xs font-semibold uppercase tracking-wider">
                <Heart className="h-3 w-3 mr-1 text-red-500" /> Avg. Heart Rate
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">72 bpm</div>
              <p className="text-[10px] text-muted-foreground mt-1">Resting: 58 bpm</p>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 bg-card border-border">
            <CardHeader className="p-4 pb-2">
              <CardDescription className="flex items-center text-xs font-semibold uppercase tracking-wider">
                <Flame className="h-3 w-3 mr-1 text-orange-500" /> Calorie Output
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">2,840 kcal</div>
              <p className="text-[10px] text-muted-foreground mt-1">Daily Avg: 405 kcal</p>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 bg-card border-border">
            <CardHeader className="p-4 pb-2">
              <CardDescription className="flex items-center text-xs font-semibold uppercase tracking-wider">
                <Calendar className="h-3 w-3 mr-1 text-primary" /> Training Streak
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">14 Days</div>
              <p className="text-[10px] text-muted-foreground mt-1">Personal Best: 21 Days</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-12 mb-10">
          {/* Muscle Heatmap */}
          <Card className="md:col-span-5 bg-card border-border flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl font-headline">Symmetry Heatmap</CardTitle>
              <CardDescription>Cumulative muscle impact for the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
              <MuscleHeatmap muscleLoads={muscleLoads} />
            </CardContent>
            <div className="p-4 border-t border-border flex justify-between items-center bg-muted/20">
              <span className="text-xs text-muted-foreground">Focus next: <span className="text-foreground font-bold">Quads & Back</span></span>
              <Button variant="ghost" size="sm" className="h-7 text-xs px-2">Analyze Details</Button>
            </div>
          </Card>

          {/* Progress Charts & Activities */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <DashboardCharts />
            
            <Card className="bg-card border-border overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between p-4">
                <div>
                  <CardTitle className="text-lg">Recent Activities</CardTitle>
                </div>
                <Button variant="outline" size="sm" className="h-8">View All</Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {[
                    { type: 'Strength', name: 'Elite Push Session', date: 'Yesterday', stat: '4,200kg Volume', icon: Dumbbell, color: 'text-primary' },
                    { type: 'Cardio', name: 'Interval Beach Run', date: '2 days ago', stat: '8.5km • 42:10', icon: Activity, color: 'text-accent' },
                  ].map((act, i) => (
                    <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg bg-card border border-border group-hover:border-primary/50 transition-colors`}>
                          <act.icon className={`h-5 w-5 ${act.color}`} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{act.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">{act.type}</Badge>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1"><Clock className="h-2 w-2" /> {act.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono text-muted-foreground">{act.stat}</span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-20">
          <AIRecommendations />
        </div>

        <MediaPlayer />
      </main>
    </div>
  );
}
