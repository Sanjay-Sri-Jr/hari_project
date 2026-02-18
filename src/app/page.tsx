'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { analyzeResumeAction, type State } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { UploadCloud, FileText, Loader2, XCircle, AlertTriangle } from 'lucide-react';
import AnalysisResults from '@/components/analysis-results';

const initialState: State = { message: null, result: null, error: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full font-bold bg-accent text-accent-foreground hover:bg-accent/90"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        'Analyze Resume'
      )}
    </Button>
  );
}

export default function Home() {
  const [state, formAction] = useFormState(analyzeResumeAction, initialState);
  const [file, setFile] = React.useState<File | null>(null);
  const [dragActive, setDragActive] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    if (state.message && state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.message,
      });
    }
  }, [state, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      if (fileInputRef.current) {
        fileInputRef.current.files = e.dataTransfer.files;
      }
    }
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-3">
            Unlock Your Career Potential
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload your resume to get an in-depth AI analysis, discover tailored job roles, and receive actionable feedback to land your dream job.
          </p>
        </div>
        
        <Card className="shadow-lg">
        <CardContent className="p-6">
          <form action={formAction} onDragEnter={handleDrag}>
            <Label
              htmlFor="resume-upload"
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-secondary transition-colors ${dragActive ? 'border-primary' : 'border-border'}`}
            >
              {file ? (
                <div className="text-center relative">
                  <FileText className="mx-auto h-16 w-16 text-primary mb-2" />
                  <p className="font-semibold">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-4 -right-4 h-8 w-8 rounded-full"
                    onClick={(e) => {
                      e.preventDefault();
                      clearFile();
                    }}
                  >
                    <XCircle className="h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PDF, DOCX, or TXT (MAX. 5MB)
                  </p>
                </div>
              )}
              <Input
                ref={fileInputRef}
                id="resume-upload"
                name="resume"
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept=".pdf,.docx,.txt"
              />
            </Label>
            {state.message && state.error && !file && (
               <div className="text-destructive text-sm mt-2 flex items-center gap-2">
                 <AlertTriangle className="h-4 w-4" />
                 {state.message}
               </div>
            )}
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {useFormStatus().pending && (
         <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-lg font-semibold">AI is analyzing your resume...</p>
            <p className="text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {state.result && (
        <div className="mt-8">
          <AnalysisResults result={state.result} />
        </div>
      )}
      </div>
    </div>
  );
}
