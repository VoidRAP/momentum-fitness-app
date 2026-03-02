export const MOCK_USER = {
  id: 'user_1',
  name: 'Alex Rivera',
  age: 21,
  heightCm: 180,
  weightKg: 80,
  fitnessGoals: 'Muscle gain, athletic performance, and progressive overload optimization.',
  dietaryGuidelines: '1.5-2.2 g/kg protein, 0.6-1 g/kg fat, maximized carbs for workout performance.',
};

export const MOCK_EXERCISES = [
  { id: 'ex_1', name: 'Bench Press', muscleGroups: { 'Pectoral': 70, 'Triceps': 20, 'Deltoids': 10 } },
  { id: 'ex_2', name: 'Squat', muscleGroups: { 'Quadriceps': 60, 'Glutes': 30, 'Lower Back': 10 } },
  { id: 'ex_3', name: 'Deadlift', muscleGroups: { 'Hamstrings': 40, 'Glutes': 30, 'Lower Back': 30 } },
  { id: 'ex_4', name: 'Overhead Press', muscleGroups: { 'Deltoids': 70, 'Triceps': 20, 'Upper Traps': 10 } },
  { id: 'ex_5', name: 'Pull Ups', muscleGroups: { 'Latissimus Dorsi': 60, 'Biceps': 20, 'Rear Delts': 20 } },
];

export const MOCK_RECENT_WORKOUTS = [
  {
    date: '2023-11-15',
    type: 'strength' as const,
    totalVolumeKg: 4200,
    intensityDescription: 'Heavy Push Day',
    muscleGroupsWorked: { 'Pectoral': 70, 'Triceps': 20, 'Deltoids': 10 },
  },
  {
    date: '2023-11-17',
    type: 'strength' as const,
    totalVolumeKg: 5100,
    intensityDescription: 'Lower Body Focus',
    muscleGroupsWorked: { 'Quadriceps': 60, 'Glutes': 30, 'Lower Back': 10 },
  },
  {
    date: '2023-11-19',
    type: 'cardio' as const,
    durationMinutes: 45,
    distanceKm: 8.5,
    intensityDescription: 'Moderate Pace Run',
  },
  {
    date: '2023-11-20',
    type: 'strength' as const,
    totalVolumeKg: 3800,
    intensityDescription: 'Back & Biceps',
    muscleGroupsWorked: { 'Latissimus Dorsi': 65, 'Biceps': 25, 'Forearms': 10 },
  },
];

export const PROGRESS_DATA = [
  { day: 'Week 1', volume: 12500, maxBench: 80 },
  { day: 'Week 2', volume: 13800, maxBench: 82.5 },
  { day: 'Week 3', volume: 13200, maxBench: 85 },
  { day: 'Week 4', volume: 15100, maxBench: 90 },
];