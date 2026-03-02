"use client"

import React from 'react';
import { SidebarNav } from '@/components/sidebar-nav';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Clock, Zap, Map as MapIcon } from "lucide-react";

export default function ActivityPage() {
  return (
    <div className="flex bg-background min-h-screen">
      <SidebarNav />
      <main className="flex-1 p-6 md:p-10">
        <header className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Cardio & GPS</h2>
          <p className="text-muted-foreground">Imported activities from Strava, Garmin, and Apple Health.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Map Visualization Placeholder */}
          <Card className="md:col-span-8 bg-card border-border overflow-hidden flex flex-col min-h-[500px]">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Morning Coastline Run</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <MapPin className="h-3 w-3" /> Santa Monica, CA • Dec 12, 2023
                  </CardDescription>
                </div>
                <Badge className="bg-orange-500 hover:bg-orange-600">STRAVA SYNCED</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0 relative bg-muted/20 flex items-center justify-center">
              <div className="absolute inset-0 opacity-40">
                <div className="w-full h-full bg-[url('https://picsum.photos/seed/map/1200/800')] bg-cover bg-center grayscale contrast-125" />
              </div>
              <div className="relative z-10 text-center p-10 bg-background/80 backdrop-blur-md rounded-2xl border border-border/50">
                <MapIcon className="h-12 w-12 text-primary mx-auto mb-4 animate-bounce" />
                <h3 className="text-xl font-bold mb-2">Interactive Route Map</h3>
                <p className="text-sm text-muted-foreground max-w-xs">GPS coordinates and polylines are processing. Your route data will appear here shortly.</p>
              </div>
              
              {/* Overlay Stats */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-4 gap-4">
                {[
                  { label: 'Distance', val: '8.42 km', icon: MapPin },
                  { label: 'Avg Pace', val: '4:52 /km', icon: Zap },
                  { label: 'Time', val: '41:02', icon: Clock },
                  { label: 'Elev Gain', val: '124 m', icon: TrendingUp },
                ].map((s, i) => (
                  <div key={i} className="bg-background/90 backdrop-blur border border-border p-3 rounded-lg shadow-xl">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold flex items-center gap-1">
                      <s.icon className="h-2.5 w-2.5" /> {s.label}
                    </p>
                    <p className="text-sm font-bold text-accent">{s.val}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sync Stats */}
          <div className="md:col-span-4 space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Health Sync Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: 'Apple Health', status: 'Connected', date: 'Just now', color: 'bg-green-500' },
                  { name: 'Strava', status: 'Connected', date: '2h ago', color: 'bg-green-500' },
                  { name: 'Garmin Connect', status: 'Sync Pending', date: 'Disconnected', color: 'bg-yellow-500' },
                  { name: 'MyFitnessPal', status: 'Connected', date: '1d ago', color: 'bg-green-500' },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border/50">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${s.color}`} />
                      <div>
                        <p className="text-sm font-semibold">{s.name}</p>
                        <p className="text-[10px] text-muted-foreground">{s.date}</p>
                      </div>
                    </div>
                    <Badge variant="ghost" className="text-xs">{s.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-bold mb-2">Performance Insights</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your cardio efficiency has increased by 5.2% over the last month. We recommend a 20min HIIT session tomorrow to optimize recovery.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}