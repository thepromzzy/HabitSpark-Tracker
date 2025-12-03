'use client';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { format, subDays } from 'date-fns';

type CalendarHeatmapProps = {
  completedDates: string[];
};

export function CalendarHeatmap({ completedDates }: CalendarHeatmapProps) {
  const today = new Date();
  const days = Array.from({ length: 365 }).map((_, i) => subDays(today, 364 - i));
  const completedSet = new Set(completedDates);

  return (
    <TooltipProvider>
      <div className="flex justify-center p-2 rounded-md border bg-card/50 overflow-x-auto">
        <div className="grid grid-flow-col grid-rows-7 gap-1 auto-cols-[12px]">
          {days.map((day, index) => {
            const dateString = format(day, 'yyyy-MM-dd');
            const isCompleted = completedSet.has(dateString);
            const isToday = format(day, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd');

            return (
              <Tooltip key={index} delayDuration={100}>
                <TooltipTrigger>
                  <div
                    className={cn('h-[12px] w-[12px] rounded-sm bg-muted/50', {
                      'bg-primary': isCompleted,
                      'ring-1 ring-foreground ring-offset-1 ring-offset-card': isToday,
                    })}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-sm font-medium">
                    {format(day, 'MMM d, yyyy')}
                  </p>
                  <p className={cn('text-xs', isCompleted ? 'text-primary' : 'text-muted-foreground')}>
                    {isCompleted ? 'Completed' : 'Not completed'}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
}
