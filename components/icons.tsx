import { Annoyed, Frown, Laugh, Meh, Smile, Bot } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

export const VisageInsightsLogo = (props: LucideProps) => (
  <Bot className="h-6 w-6" {...props} />
);

export const emotionIcons: Record<string, React.ComponentType<LucideProps>> = {
  Angry: Annoyed,
  Disgust: Annoyed,
  Fear: Frown,
  Happy: Laugh,
  Sad: Frown,
  Surprise: Smile, // Using smile as a placeholder for surprise
  Neutral: Meh,
};

export const EmotionIcon = ({ emotion, ...props }: { emotion: string } & LucideProps) => {
  const Icon = emotionIcons[emotion] || Meh;
  return <Icon {...props} />;
};
