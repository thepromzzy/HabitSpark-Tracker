import { differenceInCalendarDays, parseISO, subDays, format } from 'date-fns';

export function calculateStreaks(completedDates: string[]): { currentStreak: number; longestStreak: number } {
  if (completedDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const dates = new Set(completedDates);
  const sortedDates = completedDates.map(d => parseISO(d)).sort((a, b) => a.getTime() - b.getTime());

  // Calculate longest streak
  let longestStreak = 0;
  if (sortedDates.length > 0) {
    longestStreak = 1;
    let currentLongest = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      if (differenceInCalendarDays(sortedDates[i], sortedDates[i-1]) === 1) {
        currentLongest++;
      } else {
        longestStreak = Math.max(longestStreak, currentLongest);
        currentLongest = 1;
      }
    }
    longestStreak = Math.max(longestStreak, currentLongest);
  }
  
  // Calculate current streak
  let currentStreak = 0;
  let today = new Date();
  
  // A streak can continue from yesterday if today is not completed
  if (!dates.has(format(today, 'yyyy-MM-dd'))) {
    today = subDays(today, 1);
  }

  while (dates.has(format(today, 'yyyy-MM-dd'))) {
    currentStreak++;
    today = subDays(today, 1);
  }

  return { currentStreak, longestStreak };
}
