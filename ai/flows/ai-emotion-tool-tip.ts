'use server';
/**
 * @fileOverview Generates a tool tip explaining the meaning of a detected emotion.
 *
 * - generateToolTip - A function that generates the tool tip.
 * - EmotionToolTipInput - The input type for the generateToolTip function.
 * - EmotionToolTipOutput - The return type for the generateToolTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionToolTipInputSchema = z.object({
  emotion: z.string().describe('The detected emotion (e.g., Happy, Sad, Angry).'),
  confidence: z.number().describe('The confidence level of the emotion detection (0-1).'),
});
export type EmotionToolTipInput = z.infer<typeof EmotionToolTipInputSchema>;

const EmotionToolTipOutputSchema = z.object({
  toolTip: z.string().describe('A tool tip explaining the meaning and context of the emotion.'),
});
export type EmotionToolTipOutput = z.infer<typeof EmotionToolTipOutputSchema>;

export async function generateToolTip(input: EmotionToolTipInput): Promise<EmotionToolTipOutput> {
  return emotionToolTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emotionToolTipPrompt',
  input: {schema: EmotionToolTipInputSchema},
  output: {schema: EmotionToolTipOutputSchema},
  prompt: `You are an AI assistant that generates helpful tool tips for understanding human emotions. When given an emotion and a confidence level, explain the meaning and context of the emotion in a concise and easy-to-understand way.\n\nEmotion: {{{emotion}}}\nConfidence: {{{confidence}}}\n\nTool Tip:`,
});

const emotionToolTipFlow = ai.defineFlow(
  {
    name: 'emotionToolTipFlow',
    inputSchema: EmotionToolTipInputSchema,
    outputSchema: EmotionToolTipOutputSchema,
  },
  async input => {
    // Only generate a tool tip if the confidence is high enough.
    if (input.confidence < 0.7) {
      return {toolTip: ''}; // Return an empty tool tip if confidence is low.
    }

    const {output} = await prompt(input);
    return output!;
  }
);
