'use server';
/**
 * @fileOverview A Genkit flow for suggesting music playlists based on workout type and intensity.
 *
 * - suggestMusicPlaylists - A function that handles the music playlist suggestion process.
 * - AIMusicPlaylistSuggestionsInput - The input type for the suggestMusicPlaylists function.
 * - AIMusicPlaylistSuggestionsOutput - The return type for the suggestMusicPlaylists function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIMusicPlaylistSuggestionsInputSchema = z.object({
  workoutType: z
    .string()
    .describe('The type of workout (e.g., "Strength Training", "HIIT Cardio", "Yoga").'),
  intensity: z.string().describe('The intensity of the workout (e.g., "High", "Moderate", "Low").'),
});
export type AIMusicPlaylistSuggestionsInput = z.infer<
  typeof AIMusicPlaylistSuggestionsInputSchema
>;

const AIMusicPlaylistSuggestionsOutputSchema = z.array(
  z.object({
    name: z.string().describe('The name of the suggested playlist.'),
    description: z.string().describe('A brief description of the playlist.'),
    genre: z.string().describe('The primary music genre of the playlist (e.g., "EDM", "Rock", "Lofi Hip Hop").'),
    tempo: z.string().describe('The typical tempo of the music (e.g., "Fast", "Moderate", "Slow").'),
    mood: z.string().describe('The overall mood or vibe of the playlist (e.g., "Motivational", "Relaxing", "Energetic").'),
  })
);
export type AIMusicPlaylistSuggestionsOutput = z.infer<
  typeof AIMusicPlaylistSuggestionsOutputSchema
>;

export async function suggestMusicPlaylists(
  input: AIMusicPlaylistSuggestionsInput
): Promise<AIMusicPlaylistSuggestionsOutput> {
  return aiMusicPlaylistSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMusicPlaylistSuggestionsPrompt',
  input: { schema: AIMusicPlaylistSuggestionsInputSchema },
  output: { schema: AIMusicPlaylistSuggestionsOutputSchema },
  prompt: `You are an AI assistant specialized in recommending music playlists for workouts.

Based on the following workout details, suggest 3-5 music playlists that would be suitable to maintain motivation and focus. For each playlist, provide a name, a brief description, the primary music genre, the typical tempo, and the overall mood.

Workout Type: {{{workoutType}}}
Workout Intensity: {{{intensity}}}`,
});

const aiMusicPlaylistSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiMusicPlaylistSuggestionsFlow',
    inputSchema: AIMusicPlaylistSuggestionsInputSchema,
    outputSchema: AIMusicPlaylistSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
