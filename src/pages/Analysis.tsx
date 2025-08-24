import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ImageUpload from '@/components/ImageUpload';
import ImageViewer from '@/components/ImageViewer';
import ResultsVisualization from '@/components/ResultsVisualization';
import ExportResults from '@/components/ExportResults';
import { Upload, Zap, Download, RotateCcw, Settings } from 'lucide-react';
import { toast } from 'sonner';

const Analysis = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [srcComparison, setSrcComparison] = useState(false);
  const [threshold, setThreshold] = useState([15]);

  // Mock analysis results
  const mockResults = {
    ki67_score: 18.5,
    positive_cells: 1247,
    total_cells: 6743,
    confidence: 94.2,
    processing_time: 2.3,
    src_comparison: {
      user_score: 18.5,
      src_reference: 16.2,
      agreement: 'Good',
      icc: 0.82
    },
    regions: [
      { id: 1, x: 150, y: 200, width: 80, height: 60, ki67: 22.1 },
      { id: 2, x: 300, y: 150, width: 70, height: 70, ki67: 15.8 },
      { id: 3, x: 450, y: 300, width: 90, height: 55, ki67: 19.3 }
    ]
  };

  const handleImageUpload = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      toast.success('Image uploaded successfully');
    };
    reader.readAsDataURL(file);
  }, []);

  const processImage = async () => {
    if (!uploadedImage) {
      toast.error('Please upload an image first');
      return;
    }

    setIsProcessing(true);
    setProcessingProgress(0);

    // Simulate AI processing with progress updates
    const progressInterval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);

    // Simulate processing delay
    setTimeout(() => {
      setProcessedImage(uploadedImage); // In real app, this would be the AI-processed image
      setAnalysisResults(mockResults);
      setIsProcessing(false);
      setProcessingProgress(100);
      toast.success('Analysis completed successfully');
    }, 3000);
  };

  const resetAnalysis = () => {
    setUploadedImage(null);
    setProcessedImage(null);
    setAnalysisResults(null);
    setProcessingProgress(0);
    setIsProcessing(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Ki-67 Analysis</h1>
          <p className="text-muted-foreground mt-2">
            Upload histopathology images for AI-powered Ki-67 scoring
          </p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={resetAnalysis} variant="outline" size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          {analysisResults && <ExportResults results={analysisResults} />}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Upload and Controls */}
        <div className="space-y-6">
          {/* Image Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Image Upload</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ImageUpload onImageUpload={handleImageUpload} />
              
              {uploadedImage && (
                <div className="mt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">Image Loaded</Badge>
                    <Button 
                      onClick={processImage} 
                      disabled={isProcessing}
                      className="flex items-center space-x-2"
                    >
                      <Zap className="w-4 h-4" />
                      <span>{isProcessing ? 'Processing...' : 'Analyze'}</span>
                    </Button>
                  </div>
                  
                  {isProcessing && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Processing...</span>
                        <span>{Math.round(processingProgress)}%</span>
                      </div>
                      <Progress value={processingProgress} />
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Analysis Settings */}
          {uploadedImage && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Analysis Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Detection Threshold: {threshold[0]}%</Label>
                  <Slider
                    value={threshold}
                    onValueChange={setThreshold}
                    max={50}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="src-comparison">SRC Comparison</Label>
                  <Switch
                    id="src-comparison"
                    checked={srcComparison}
                    onCheckedChange={setSrcComparison}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Results */}
          {analysisResults && (
            <Card>
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary">{analysisResults.ki67_score}%</p>
                    <p className="text-sm text-muted-foreground">Ki-67 Score</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold">{analysisResults.confidence}%</p>
                    <p className="text-sm text-muted-foreground">Confidence</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Positive Cells:</span>
                    <span className="text-sm font-medium">{analysisResults.positive_cells.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Total Cells:</span>
                    <span className="text-sm font-medium">{analysisResults.total_cells.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Processing Time:</span>
                    <span className="text-sm font-medium">{analysisResults.processing_time}s</span>
                  </div>
                </div>

                {srcComparison && analysisResults.src_comparison && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold">SRC Comparison</h4>
                      <div className="flex justify-between">
                        <span className="text-sm">Your Score:</span>
                        <span className="text-sm font-medium">{analysisResults.src_comparison.user_score}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">SRC Reference:</span>
                        <span className="text-sm font-medium">{analysisResults.src_comparison.src_reference}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Agreement:</span>
                        <Badge variant="secondary" className="text-xs">
                          {analysisResults.src_comparison.agreement}
                        </Badge>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Panel - Image Viewer and Results */}
        <div className="lg:col-span-2 space-y-6">
          {uploadedImage ? (
            <Tabs defaultValue="viewer" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="viewer">Image Viewer</TabsTrigger>
                <TabsTrigger value="visualization" disabled={!analysisResults}>
                  Results & Charts
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="viewer" className="space-y-4">
                <ImageViewer
                  originalImage={uploadedImage}
                  processedImage={processedImage}
                  regions={analysisResults?.regions}
                />
              </TabsContent>
              
              <TabsContent value="visualization">
                {analysisResults && (
                  <ResultsVisualization 
                    results={analysisResults} 
                    srcComparison={srcComparison}
                  />
                )}
              </TabsContent>
            </Tabs>
          ) : (
            <Card className="h-96 flex items-center justify-center border-dashed border-2">
              <div className="text-center space-y-4">
                <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="text-lg font-semibold">No Image Uploaded</h3>
                  <p className="text-muted-foreground">
                    Upload a histopathology image to begin analysis
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analysis;