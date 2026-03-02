"use client"

import React from 'react';
import { SidebarNav } from '@/components/sidebar-nav';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Save, Trash2, Dumbbell } from "lucide-react";

export default function WorkoutPage() {
  return (
    <div className="flex bg-background min-h-screen">
      <SidebarNav />
      <main className="flex-1 p-6 md:p-10">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">New Session</h2>
            <p className="text-muted-foreground">Log your sets and reps to track progressive overload.</p>
          </div>
          <Button className="bg-primary hover:bg-accent text-primary-foreground font-semibold px-6">
            <Save className="mr-2 h-4 w-4" /> Save Workout
          </Button>
        </header>

        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Dumbbell className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Bench Press (Barbell)</CardTitle>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-12 gap-4 text-xs font-bold uppercase text-muted-foreground mb-2 px-2">
                <div className="col-span-1 text-center">Set</div>
                <div className="col-span-4 text-center">Previous</div>
                <div className="col-span-3 text-center">kg</div>
                <div className="col-span-3 text-center">Reps</div>
                <div className="col-span-1"></div>
              </div>
              
              <div className="space-y-2">
                {[1, 2, 3].map((set) => (
                  <div key={set} className="grid grid-cols-12 gap-4 items-center p-2 rounded-md hover:bg-muted/30 transition-colors">
                    <div className="col-span-1 text-center font-bold text-accent">{set}</div>
                    <div className="col-span-4 text-center text-sm text-muted-foreground">80 kg x 10</div>
                    <div className="col-span-3">
                      <Input defaultValue="82.5" className="h-9 text-center bg-background/50" />
                    </div>
                    <div className="col-span-3">
                      <Input defaultValue="8" className="h-9 text-center bg-background/50" />
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <div className="w-5 h-5 rounded border-2 border-primary/30 flex items-center justify-center cursor-pointer hover:border-accent hover:bg-accent/10 transition-colors">
                        <div className="w-2.5 h-2.5 rounded-sm" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" size="sm" className="w-full mt-6 border-dashed border-primary/30 text-primary hover:bg-primary/5 hover:border-primary">
                <Plus className="h-4 w-4 mr-2" /> Add Set
              </Button>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full h-16 border-2 border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all">
            <Plus className="h-6 w-6 mr-2" /> Add Next Exercise
          </Button>
        </div>
      </main>
    </div>
  );
}