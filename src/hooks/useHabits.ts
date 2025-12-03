'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Habit } from '@/types';

const STORAGE_KEY = 'habit-spark-tracker';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedHabits = localStorage.getItem(STORAGE_KEY);
      if (storedHabits) {
        setHabits(JSON.parse(storedHabits));
      }
    } catch (error) {
      console.error('Failed to load habits from local storage:', error);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
      } catch (error) {
        console.error('Failed to save habits to local storage:', error);
      }
    }
  }, [habits, isLoaded]);

  const addHabit = useCallback((name: string, description?: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      description,
      createdAt: new Date().toISOString(),
      completedDates: [],
    };
    setHabits(prev => [newHabit, ...prev]);
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== id));
  }, []);
  
  const toggleHabitCompletion = useCallback((id: string, date: string) => {
    setHabits(prev =>
      prev.map(habit => {
        if (habit.id === id) {
          const completedDates = new Set(habit.completedDates);
          if (completedDates.has(date)) {
            completedDates.delete(date);
          } else {
            completedDates.add(date);
          }
          return { ...habit, completedDates: Array.from(completedDates).sort() };
        }
        return habit;
      })
    );
  }, []);
  
  const updateHabit = useCallback((id: string, name: string, description?: string) => {
    setHabits(prev =>
      prev.map(habit =>
        habit.id === id ? { ...habit, name, description } : habit
      )
    );
  }, []);


  return { habits, addHabit, deleteHabit, updateHabit, toggleHabitCompletion, isLoaded };
}
