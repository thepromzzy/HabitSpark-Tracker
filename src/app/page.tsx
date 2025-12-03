'use client';

import { useHabits } from '@/hooks/useHabits';
import { AddHabitDialog } from '@/components/AddHabitDialog';
import { HabitCard } from '@/components/HabitCard';
import { Sparkles } from 'lucide-react';
import { HabitCardSkeleton } from '@/components/HabitCardSkeleton';

export default function Home() {
  const { habits, addHabit, deleteHabit, toggleHabitCompletion, isLoaded } = useHabits();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm py-4 px-4 md:px-8 border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
                <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold font-headline">HabitSpark</h1>
          </div>
          <AddHabitDialog onAddHabit={addHabit} />
        </div>
      </header>

      <main className="py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {isLoaded && habits.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-lg border border-dashed flex flex-col items-center justify-center min-h-[50vh]">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Start a new journey</h2>
                <p className="text-muted-foreground mt-2 max-w-sm">You haven't created any habits yet. <br/> Click "Add New Habit" to get started building a better you.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {habits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggle={toggleHabitCompletion}
                  onDelete={deleteHabit}
                />
              ))}
            </div>
          )}
          {!isLoaded && (
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <HabitCardSkeleton />
                <HabitCardSkeleton />
                <HabitCardSkeleton />
            </div>
          )}
        </div>
      </main>
      <footer className="text-center py-6 px-4 text-sm text-muted-foreground">
        Built with &#x2764;&#xFE0F; for building better habits.
      </footer>
    </div>
  );
}
