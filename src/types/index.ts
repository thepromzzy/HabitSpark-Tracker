export type Habit = {
  id: string;
  name: string;
  description?: string;
  createdAt: string; // ISO String
  completedDates: string[]; // 'YYYY-MM-DD'
};
