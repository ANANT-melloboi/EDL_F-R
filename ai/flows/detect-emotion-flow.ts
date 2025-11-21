'use server';
/**
 * @fileOverview A flow for detecting the primary emotion from a photo of a face.
 *
 * - detectEmotion - A function that takes an image and returns the detected emotion.
 * - DetectEmotionInput - The input type for the detectEmotion function.
 * - DetectEmotionOutput - The return type for the detectEmotion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionEnum = z.enum(['Happy', 'Sad', 'Angry', 'Surprise', 'Fear', 'Disgust', 'Neutral']);

const DetectEmotionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a person's face, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectEmotionInput = z.infer<typeof DetectEmotionInputSchema>;

const DetectEmotionOutputSchema = z.object({
  emotion: EmotionEnum.describe('The most prominent detected emotion.'),
  confidence: z.number().min(0).max(1).describe('The confidence score of the detection (0-1).'),
});
export type DetectEmotionOutput = z.infer<typeof DetectEmotionOutputSchema>;

export async function detectEmotion(input: DetectEmotionInput): Promise<DetectEmotionOutput> {
  return detectEmotionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectEmotionPrompt',
  input: {schema: DetectEmotionInputSchema},
  output: {schema: DetectEmotionOutputSchema},
  prompt: `You are an expert in analyzing human facial expressions. Analyze the provided photo and identify the primary emotion being displayed. The possible emotions are: ${EmotionEnum.options.join(
    ', '
  )}.

Determine the most prominent emotion and provide a confidence score between 0 and 1.

Photo: {{media url=photoDataUri}}`,
});

const detectEmotionFlow = ai.defineFlow(
  {
    name: 'detectEmotionFlow',
    inputSchema: DetectEmotionInputSchema,
    outputSchema: DetectEmotionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
