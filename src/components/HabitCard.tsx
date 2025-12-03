'use client';

import type { Habit } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { calculateStreaks } from '@/lib/habits';
import { format } from 'date-fns';
import { Check, Flame, Trash2, Zap } from 'lucide-react';
import { CalendarHeatmap } from './CalendarHeatmap';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { cn } from '@/lib/utils';

type HabitCardProps = {
  habit: Habit;
  onToggle: (id: string, date: string) => void;
  onDelete: (id: string) => void;
};

export function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const isCompletedToday = habit.completedDates.includes(todayStr);

  const { currentStreak, longestStreak } = calculateStreaks(habit.completedDates);

  return (
    <Card className="flex flex-col transition-all duration-200 ease-in-out hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-primary/10">
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
            <div>
                <CardTitle className="font-headline">{habit.name}</CardTitle>
                {habit.description && <CardDescription className="mt-1">{habit.description}</CardDescription>}
            </div>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive shrink-0">
                        <Trash2 className="h-4 w-4" />
                         <span className="sr-only">Delete habit</span>
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your habit and all its data.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(habit.id)} className={buttonVariants({ variant: "destructive" })}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-6">
        <div className="flex justify-around items-center p-4 rounded-lg bg-muted/50">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">{currentStreak}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1"><Zap className="h-4 w-4 text-chart-4" /> Current Streak</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{longestStreak}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1"><Flame className="h-4 w-4 text-chart-5" /> Longest Streak</p>
          </div>
        </div>
        <CalendarHeatmap completedDates={habit.completedDates} />
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          size="lg"
          variant={isCompletedToday ? 'outline' : 'default'}
          onClick={() => onToggle(habit.id, todayStr)}
        >
          {isCompletedToday ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Completed Today
            </>
          ) : (
            'Mark as Complete'
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
