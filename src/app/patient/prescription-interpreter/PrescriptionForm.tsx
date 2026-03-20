
'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Camera, Upload, Sparkles, Loader2, TriangleAlert, Pill, FileText, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { interpretPrescriptionAction } from './actions';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  success: false,
  message: "",
  analysis: null,
};

export function PrescriptionForm() {
  const { userData } = useAuth();
  const [state, formAction] = useActionState(interpretPrescriptionAction, initialState);
  const [photo, setPhoto] = useState<string | null>(null);
  const [mode, setMode] = useState<'camera' | 'upload' | 'text'>('upload');
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (mode === 'camera') {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions to use this feature.',
          });
          setMode('upload');
        }
      };
      getCameraPermission();
    } else if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  }, [mode, toast]);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const dataUri = canvas.toDataURL('image/jpeg');
        setPhoto(dataUri);
        setMode('upload');
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill className="h-6 w-6 text-primary" />
            Prescription Interpreter
          </CardTitle>
          <CardDescription>
            Upload a photo or enter the text from your prescription for an AI-powered summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="userId" value={userData?.uid || ''} />
            <input type="hidden" name="photoDataUri" value={photo || ''} />

            <div className="flex flex-wrap gap-2 mb-4">
              <Button 
                type="button" 
                variant={mode === 'camera' ? 'default' : 'outline'} 
                onClick={() => setMode('camera')}
              >
                <Camera className="mr-2 h-4 w-4" /> Camera
              </Button>
              <Button 
                type="button" 
                variant={mode === 'upload' ? 'default' : 'outline'} 
                onClick={() => setMode('upload')}
              >
                <Upload className="mr-2 h-4 w-4" /> Upload
              </Button>
              <Button 
                type="button" 
                variant={mode === 'text' ? 'default' : 'outline'} 
                onClick={() => setMode('text')}
              >
                <FileText className="mr-2 h-4 w-4" /> Text Only
              </Button>
            </div>

            {mode === 'camera' && (
              <div className="space-y-4">
                <video ref={videoRef} className="w-full aspect-video rounded-md bg-black" autoPlay muted playsInline />
                {!hasCameraPermission && (
                  <Alert variant="destructive">
                    <TriangleAlert className="h-4 w-4" />
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>Please allow camera access in your browser.</AlertDescription>
                  </Alert>
                )}
                <Button type="button" className="w-full" onClick={takePhoto} disabled={!hasCameraPermission}>
                  Capture Photo
                </Button>
                <canvas ref={canvasRef} className="hidden" />
              </div>
            )}

            {mode === 'upload' && (
              <div className="space-y-4">
                {photo ? (
                  <div className="relative aspect-video rounded-md overflow-hidden border">
                    <img src={photo} alt="Prescription" className="object-contain w-full h-full" />
                    <Button 
                      type="button" 
                      variant="destructive" 
                      size="sm" 
                      className="absolute top-2 right-2"
                      onClick={() => setPhoto(null)}
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed rounded-lg p-10 text-center space-y-4">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                    <div>
                      <Button type="button" variant="outline" asChild>
                        <label className="cursor-pointer">
                          Choose Image
                          <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                        </label>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {mode === 'text' && (
              <Textarea 
                name="rawText" 
                placeholder="Type the prescription text here..." 
                rows={5}
                className="text-base"
              />
            )}

            <Alert>
              <TriangleAlert className="h-4 w-4" />
              <AlertTitle>Disclaimer</AlertTitle>
              <AlertDescription>
                This is an AI tool. Always verify with your doctor or pharmacist before taking any medication.
              </AlertDescription>
            </Alert>

            <Button type="submit" className="w-full" disabled={!photo && mode !== 'text'}>
              <Sparkles className="mr-2 h-4 w-4" />
              Interpret Prescription
            </Button>
          </form>

          {state.message && !state.success && (
            <Alert variant="destructive" className="mt-4">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {state.analysis && (
        <div className="space-y-6">
          <Card className="border-primary/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                Interpretation Result
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {state.analysis.medications.map((med: any, i: number) => (
                  <div key={i} className="p-4 rounded-lg bg-secondary/50 border space-y-2">
                    <h4 className="font-bold text-lg flex items-center gap-2">
                      <Pill className="h-4 w-4 text-primary" />
                      {med.name}
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2 text-sm">
                      <p><span className="font-semibold">Dosage:</span> {med.dosage}</p>
                      <p><span className="font-semibold">Frequency:</span> {med.frequency}</p>
                    </div>
                    {med.instructions && (
                      <p className="text-sm italic text-muted-foreground">
                        Instructions: {med.instructions}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  AI Summary
                </h4>
                <p className="text-muted-foreground whitespace-pre-line bg-muted p-4 rounded-md">
                  {state.analysis.summary}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
