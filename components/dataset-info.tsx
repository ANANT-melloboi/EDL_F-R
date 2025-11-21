import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const emotions = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral'];
const preprocessingSteps = [
  'Grayscale Conversion',
  '48x48 Pixel Resizing',
  'Horizontal Flipping',
  'Random Rotation',
  'Random Zooming',
  'Random Shifting',
];

const DatasetInfo = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dataset Information</CardTitle>
        <CardDescription>Details about the training dataset and preprocessing.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-medium text-sm mb-2">Facial Expressions (7 Classes)</h3>
          <div className="flex flex-wrap gap-2">
            {emotions.map((emotion) => (
              <Badge key={emotion} variant="secondary">
                {emotion}
              </Badge>
            ))}
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="font-medium text-sm mb-2">Preprocessing & Augmentation</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {preprocessingSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default DatasetInfo;
