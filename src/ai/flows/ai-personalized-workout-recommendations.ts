'use server';
/**
 * @fileOverview A Genkit flow for generating personalized workout recommendations and recovery strategies.
 *
 * - aiPersonalizedWorkoutRecommendations - A function that handles the AI-powered workout recommendation process.
 * - AIWorkoutRecommendationInput - The input type for the aiPersonalizedWorkoutRecommendations function.
 * - AIWorkoutRecommendationOutput - The return type for the aiPersonalizedWorkoutRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIWorkoutRecommendationInputSchema = z.object({
  age: z.number().describe('The user\u0027s age in years.'),
  heightCm: z.number().describe('The user\u0027s height in centimeters.'),
  weightKg: z.number().describe('The user\u0027s weight in kilograms.'),
  fitnessGoals: z.string().describe('The user\u0027s primary fitness goals (e.g., muscle gain, endurance, fat loss).'),
  dietaryGuidelines: z.string().describe('The user\u0027s specific dietary guidelines (e.g., 1.5-2.2 g/kg protein, 0.6-1 g/kg fat).'),
  recentWorkouts: z.array(z.object({
    date: z.string().describe('Date of the workout in YYYY-MM-DD format.'),
    type: z.enum(['strength', 'cardio']).describe('Type of workout.'),
    totalVolumeKg: z.number().optional().describe('Total weight lifted in kg for strength workouts.'),
    durationMinutes: z.number().optional().describe('Duration in minutes for cardio workouts.'),
    distanceKm: z.number().optional().describe('Distance in km for cardio workouts.'),
    muscleGroupsWorked: z.record(z.number()).optional().describe('Estimated percentage of impact per muscle group, e.g., { \"Pectoral\": 70, \"Triceps\": 20 } for strength workouts.'),
    intensityDescription: z.string().optional().describe('A brief description of workout intensity or specific achievements.'),
  })).describe('A summary of recent workouts, including type, volume, and muscle groups worked.'),
});
export type AIWorkoutRecommendationInput = z.infer<typeof AIWorkoutRecommendationInputSchema>;

const AIWorkoutRecommendationOutputSchema = z.object({
  personalizedWorkoutPlan: z.array(z.object({
    day: z.string().describe('Day of the week or specific date for the recommendation.'),
    focus: z.string().describe('Main focus of the workout (e.g., Chest & Triceps, Long Run, Active Recovery).'),
    exercises: z.array(z.string()).describe('List of recommended exercises.'),
    setsRepsWeight: z.string().optional().describe('Recommended sets, reps, and weight ranges for strength exercises.'),
    cardioRecommendation: z.string().optional().describe('Specific cardio recommendation (e.g., 30 min moderate intensity run).'),
  })).describe('A structured plan for upcoming workouts.'),
  recoveryStrategies: z.array(z.string()).describe('Specific strategies to aid in recovery and prevent overtraining (e.g., foam rolling, nutrition tips, sleep recommendations).'),
  performanceTips: z.array(z.string()).describe('Tips to optimize performance based on past data and goals.'),
  overallSummary: z.string().describe('An overall summary of the recommendations and rationale.'),
});
export type AIWorkoutRecommendationOutput = z.infer<typeof AIWorkoutRecommendationOutputSchema>;

export async function aiPersonalizedWorkoutRecommendations(input: AIWorkoutRecommendationInput): Promise<AIWorkoutRecommendationOutput> {
  return aiPersonalizedWorkoutRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutRecommendationPrompt',
  input: { schema: AIWorkoutRecommendationInputSchema },
  output: { schema: AIWorkoutRecommendationOutputSchema },
  prompt: `Eres un entrenador personal y arquitecto de fitness avanzado, especializado en optimización de rendimiento y prevención de estancamiento. Analizarás los datos proporcionados sobre el usuario, sus objetivos y su historial de entrenamiento para generar recomendaciones de entrenamiento personalizadas y estrategias de recuperación.\n\nConsidera el balance entre los grupos musculares trabajados, la sobrecarga progresiva, la especificidad de los objetivos del usuario y su adherencia dietética.\n\n**Perfil del Usuario:**\n- Edad: {{{age}}} años\n- Altura: {{{heightCm}}} cm\n- Peso: {{{weightKg}}} kg\n- Objetivos de Fitness: {{{fitnessGoals}}}\n- Directrices Dietéticas: {{{dietaryGuidelines}}}\n\n**Historial de Entrenamientos Recientes:**\n{{#each recentWorkouts}}\n- Fecha: {{{date}}}, Tipo: {{{type}}}\n  {{#if totalVolumeKg}} Volumen Total: {{{totalVolumeKg}}} kg{{/if}}\n  {{#if durationMinutes}} Duración: {{{durationMinutes}}} minutos{{/if}}\n  {{#if distanceKm}} Distancia: {{{distanceKm}}} km{{/if}}\n  {{#if muscleGroupsWorked}} Músculos Trabajados: {{#each muscleGroupsWorked}}{{@key}} ({{this}}%){{#unless @last}}, {{/unless}}{{/each}}{{/if}}\n  {{#if intensityDescription}} Descripción: {{{intensityDescription}}}{{/if}}\n{{/each}}\n\nBasado en esta información, por favor, genera un plan de entrenamiento semanal personalizado, estrategias de recuperación y consejos para optimizar el rendimiento y evitar el estancamiento. Asegúrate de que las recomendaciones sean progresivas y alineadas con los objetivos del usuario.`,
});

const aiPersonalizedWorkoutRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiPersonalizedWorkoutRecommendationsFlow',
    inputSchema: AIWorkoutRecommendationInputSchema,
    outputSchema: AIWorkoutRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  },
);
