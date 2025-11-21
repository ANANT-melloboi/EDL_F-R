'use server';

import { generateToolTip } from '@/ai/flows/ai-emotion-tool-tip';
import { detectEmotion as detectEmotionFlow } from '@/ai/flows/detect-emotion-flow';

export async function getEmotionTooltip(emotion: string, confidence: number) {
  try {
    const result = await generateToolTip({ emotion, confidence });
    return result.toolTip;
  } catch (error) {
    console.error('Error generating tooltip:', error);
    return 'Could not generate tooltip.';
  }
}

export async function detectEmotion(photoDataUri: string) {
    try {
        const result = await detectEmotionFlow({ photoDataUri });
        return result;
    } catch (error) {
        console.error('Error detecting emotion:', error);
        return null;
    }
}
