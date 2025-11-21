'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { getEmotionTooltip, detectEmotion } from '@/app/lib/actions';
import { Loader2, Sparkles, Wand2, Video } from 'lucide-react';
import { EmotionIcon } from './icons';
import { useToast } from '@/hooks/use-toast';

const RealTimeDetection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isClient, setIsClient] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [detectedEmotion, setDetectedEmotion] = useState<{emotion: string, confidence: number} | null>(null);
  const [tooltip, setTooltip] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [isLoadingTooltip, setIsLoadingTooltip] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // This effect runs only once on the client after mounting
    setIsClient(true);
  }, []);
  
  const getCameraPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('Camera not supported on this browser');
        setHasCameraPermission(false);
        toast({
            variant: 'destructive',
            title: 'Camera Not Supported',
            description: 'Your browser does not support camera access.',
        });
        return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasCameraPermission(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings to use this feature.',
      });
    }
  }, [toast]);

  useEffect(() => {
    // This effect runs once isClient is true
    if (isClient) {
        getCameraPermission();
    }
  }, [isClient, getCameraPermission]);


  const captureFrame = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        // Flip the image horizontally
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg');
      }
    }
    return null;
  }, []);

  const handleDetection = useCallback(async () => {
    if (isDetecting) return;
    
    const imageDataUri = captureFrame();
    if (!imageDataUri) return;

    setIsDetecting(true);
    try {
      const result = await detectEmotion(imageDataUri);
      if (result) {
          setDetectedEmotion(result);
          setTooltip('');
      }
    } catch (error) {
      console.error("Detection error:", error);
    } finally {
      setIsDetecting(false);
    }
  }, [captureFrame, isDetecting]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isClient && hasCameraPermission) {
      interval = setInterval(() => {
        handleDetection();
      }, 5000); // Detect every 5 seconds
    }
    return () => {
        if (interval) {
            clearInterval(interval);
        }
    }
  }, [isClient, hasCameraPermission, handleDetection]);

  const handleGetTooltip = async () => {
    if (!detectedEmotion) return;
    setIsLoadingTooltip(true);
    setPopoverOpen(true);
    try {
      const result = await getEmotionTooltip(detectedEmotion.emotion, detectedEmotion.confidence);
      setTooltip(result);
    } catch (error) {
      console.error(error);
      setTooltip('Could not load explanation.');
    } finally {
      setIsLoadingTooltip(false);
    }
  };
  
  if (!isClient) {
    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>Real-Time Detection</CardTitle>
                <CardDescription>Live facial expression analysis from your webcam feed.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col items-center justify-center">
                <div className="relative w-full max-w-sm aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
                 <div className="mt-6 text-center w-full max-w-sm">
                    <div className="flex items-center justify-center gap-4">
                        <p className="text-lg font-medium">
                        Detected:
                        <span className="font-bold text-primary ml-2">...</span>
                        </p>
                        <Button variant="outline" size="sm" disabled>
                            <Wand2 className="h-4 w-4" />
                            <span className="ml-2">Explain</span>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Real-Time Detection</CardTitle>
        <CardDescription>Live facial expression analysis from your webcam feed.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center">
        <div className="relative w-full max-w-sm aspect-video bg-muted rounded-lg flex items-center justify-center">
          <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline style={{ transform: "scaleX(-1)" }} />
          <canvas ref={canvasRef} className="hidden" />
          
          {hasCameraPermission === undefined && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 rounded-lg">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Accessing camera...</p>
            </div>
          )}
          
          {hasCameraPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 rounded-lg p-4">
                <Alert variant="destructive">
                    <Video className="h-4 w-4" />
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access to use this feature.
                    </AlertDescription>
                </Alert>
            </div>
          )}

          {hasCameraPermission && (
            <>
            {isDetecting && !detectedEmotion && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 rounded-lg">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Detecting emotion...</p>
                </div>
            )}
            {detectedEmotion && (
                <div 
                  key={`${detectedEmotion.emotion}-${detectedEmotion.confidence}`}
                  className="absolute inset-[10%] rounded-lg border-2 border-primary/80 shadow-2xl flex flex-col justify-between pointer-events-none animate-bounding-box-in"
                >
                  <div className="p-2 bg-black/50 rounded-t-md backdrop-blur-sm">
                    <Badge variant="outline" className="border-primary bg-primary/90 text-primary-foreground select-none text-sm">
                      <EmotionIcon emotion={detectedEmotion.emotion} className="mr-2 h-4 w-4" />
                      {detectedEmotion.emotion}: {(detectedEmotion.confidence * 100).toFixed(1)}%
                    </Badge>
                  </div>
                </div>
            )}
            </>
          )}
        </div>
        <div className="mt-6 text-center w-full max-w-sm">
          <div className="flex items-center justify-center gap-4">
            <p className="text-lg font-medium">
              Detected:
              <span className="font-bold text-primary ml-2">{detectedEmotion?.emotion || '...'}</span>
            </p>
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" onClick={handleGetTooltip} disabled={isLoadingTooltip || !detectedEmotion}>
                  {isLoadingTooltip ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="h-4 w-4" />
                  )}
                  <span className="ml-2">Explain</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none flex items-center">
                      <Sparkles className="h-4 w-4 mr-2 text-accent" />
                      Understanding "{detectedEmotion?.emotion}"
                    </h4>
                    {isLoadingTooltip ? (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Generating explanation...</span>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {tooltip || 'No explanation available.'}
                      </p>
                    )}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RealTimeDetection;
