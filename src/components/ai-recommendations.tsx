"use client"

import React, { useState, useEffect } from 'react';
import { aiPersonalizedWorkoutRecommendations, type AIWorkoutRecommendationOutput } from '@/ai/flows/ai-personalized-workout-recommendations';
import { suggestMusicPlaylists, type AIMusicPlaylistSuggestionsOutput } from '@/ai/flows/ai-music-playlist-suggestions';
import { MOCK_USER, MOCK_RECENT_WORKOUTS } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BrainCircuit, Sparkles, Music, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<AIWorkoutRecommendationOutput | null>(null);
  const [playlists, setPlaylists] = useState<AIMusicPlaylistSuggestionsOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAIInsights = async () => {
    setLoading(true);
    try {
      const recResult = await aiPersonalizedWorkoutRecommendations({
        age: MOCK_USER.age,
        heightCm: MOCK_USER.heightCm,
        weightKg: MOCK_USER.weightKg,
        fitnessGoals: MOCK_USER.fitnessGoals,
        dietaryGuidelines: MOCK_USER.dietaryGuidelines,
        recentWorkouts: MOCK_RECENT_WORKOUTS,
      });
      setRecommendations(recResult);

      const musicResult = await suggestMusicPlaylists({
        workoutType: "Strength Training",
        intensity: "High"
      });
      setPlaylists(musicResult);
    } catch (error) {
      console.error("AI insight failed", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAIInsights();
  }, []);

  if (loading) {
    return (
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="flex flex-col items-center justify-center h-64 gap-4">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground animate-pulse">Analyzing performance data & creating strategy...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6">
      {recommendations && (
        <Card className="border-accent/20 bg-accent/5 overflow-hidden">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
              <BrainCircuit className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-xl">Momentum AI Insights</CardTitle>
              <CardDescription>Personalized recommendations based on your recent activity.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto" onClick={fetchAIInsights}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-accent mb-3 flex items-center gap-2">
                <Sparkles className="h-3 w-3" /> Recommended Focus
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {recommendations.personalizedWorkoutPlan.slice(0, 2).map((plan, i) => (
                  <Card key={i} className="bg-background/50 border-border/50">
                    <CardHeader className="p-4">
                      <Badge variant="outline" className="w-fit mb-1">{plan.day}</Badge>
                      <CardTitle className="text-base">{plan.focus}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <ul className="text-xs space-y-1 text-muted-foreground list-disc pl-4">
                        {plan.exercises.map((ex, idx) => <li key={idx}>{ex}</li>)}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Recovery Strategy</h4>
                <ul className="text-sm space-y-2">
                  {recommendations.recoveryStrategies.map((item, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Performance Optimization</h4>
                <ul className="text-sm space-y-2">
                  {recommendations.performanceTips.map((item, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-accent/5 p-4 border-t border-accent/10">
            <p className="text-xs text-muted-foreground italic">"{recommendations.overallSummary}"</p>
          </CardFooter>
        </Card>
      )}

      {playlists && (
        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Music className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Workout Rhythms</CardTitle>
              <CardDescription>AI-generated playlist suggestions for today's session.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            {playlists.map((playlist, i) => (
              <Card key={i} className="bg-card hover:border-primary/50 transition-colors cursor-pointer group">
                <CardHeader className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-primary/20 text-primary border-none">{playlist.genre}</Badge>
                    <span className="text-[10px] text-muted-foreground font-mono">{playlist.tempo}</span>
                  </div>
                  <CardTitle className="text-sm group-hover:text-primary transition-colors">{playlist.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-xs text-muted-foreground leading-relaxed">{playlist.description}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex items-center justify-between">
                  <span className="text-[10px] text-accent font-bold uppercase">{playlist.mood}</span>
                </CardFooter>
              </Card>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}