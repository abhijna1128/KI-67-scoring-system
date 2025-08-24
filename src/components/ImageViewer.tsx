import React, { useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ZoomIn, ZoomOut, RotateCcw, Eye, EyeOff, Maximize, Grid } from 'lucide-react';

interface Region {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  ki67: number;
}

interface ImageViewerProps {
  originalImage: string;
  processedImage?: string | null;
  regions?: Region[];
}

const ImageViewer: React.FC<ImageViewerProps> = ({ 
  originalImage, 
  processedImage, 
  regions = [] 
}) => {
  const [showOverlay, setShowOverlay] = useState(true);
  const [showRegions, setShowRegions] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<number | null>(null);

  const RegionOverlay: React.FC<{ regions: Region[] }> = ({ regions }) => (
    <div className="absolute inset-0 pointer-events-none">
      {regions.map((region) => (
        <div
          key={region.id}
          className={`absolute border-2 pointer-events-auto cursor-pointer transition-all ${
            selectedRegion === region.id 
              ? 'border-red-500 bg-red-500/20' 
              : 'border-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20'
          }`}
          style={{
            left: `${region.x}px`,
            top: `${region.y}px`,
            width: `${region.width}px`,
            height: `${region.height}px`,
          }}
          onClick={() => setSelectedRegion(selectedRegion === region.id ? null : region.id)}
        >
          <div className="absolute -top-8 left-0">
            <Badge variant="secondary" className="text-xs">
              {region.ki67}%
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="overlay"
              checked={showOverlay}
              onCheckedChange={setShowOverlay}
            />
            <Label htmlFor="overlay">Show Overlay</Label>
          </div>
          
          {regions.length > 0 && (
            <div className="flex items-center space-x-2">
              <Switch
                id="regions"
                checked={showRegions}
                onCheckedChange={setShowRegions}
              />
              <Label htmlFor="regions">Show Regions</Label>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="outline">
            <Grid className="w-3 h-3 mr-1" />
            {regions.length} regions
          </Badge>
          {selectedRegion && (
            <Badge variant="default">
              Region {selectedRegion}: {regions.find(r => r.id === selectedRegion)?.ki67}%
            </Badge>
          )}
        </div>
      </div>

      <Tabs defaultValue={processedImage ? "comparison" : "original"} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="original">Original</TabsTrigger>
          <TabsTrigger value="processed" disabled={!processedImage}>
            AI Processed
          </TabsTrigger>
          <TabsTrigger value="comparison" disabled={!processedImage}>
            Side by Side
          </TabsTrigger>
        </TabsList>

        <TabsContent value="original">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Original Image</span>
                <div className="flex space-x-2">
                  {/* Zoom controls will be added by TransformWrapper */}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <TransformWrapper
                initialScale={1}
                minScale={0.1}
                maxScale={10}
                centerOnInit
              >
                {({ zoomIn, zoomOut, resetTransform }) => (
                  <>
                    <div className="absolute top-4 right-4 z-10 flex space-x-1">
                      <Button size="icon" variant="outline" onClick={() => zoomIn()}>
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => zoomOut()}>
                        <ZoomOut className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => resetTransform()}>
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <TransformComponent
                      wrapperStyle={{ 
                        width: '100%', 
                        height: '500px', 
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      <div className="relative">
                        <img
                          src={originalImage}
                          alt="Original histopathology"
                          className="max-w-none"
                          style={{ width: 'auto', height: 'auto' }}
                        />
                        {showRegions && regions.length > 0 && (
                          <RegionOverlay regions={regions} />
                        )}
                      </div>
                    </TransformComponent>
                  </>
                )}
              </TransformWrapper>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="processed">
          {processedImage && (
            <Card>
              <CardHeader>
                <CardTitle>AI Processed Image</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <TransformWrapper
                  initialScale={1}
                  minScale={0.1}
                  maxScale={10}
                  centerOnInit
                >
                  {({ zoomIn, zoomOut, resetTransform }) => (
                    <>
                      <div className="absolute top-4 right-4 z-10 flex space-x-1">
                        <Button size="icon" variant="outline" onClick={() => zoomIn()}>
                          <ZoomIn className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="outline" onClick={() => zoomOut()}>
                          <ZoomOut className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="outline" onClick={() => resetTransform()}>
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <TransformComponent
                        wrapperStyle={{ 
                          width: '100%', 
                          height: '500px', 
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                      >
                        <div className="relative">
                          <img
                            src={processedImage}
                            alt="AI processed histopathology"
                            className="max-w-none"
                            style={{ width: 'auto', height: 'auto' }}
                          />
                          {showOverlay && showRegions && regions.length > 0 && (
                            <RegionOverlay regions={regions} />
                          )}
                        </div>
                      </TransformComponent>
                    </>
                  )}
                </TransformWrapper>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="comparison">
          {processedImage && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Original</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={originalImage}
                      alt="Original"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">AI Processed</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={processedImage}
                      alt="AI Processed"
                      className="w-full h-full object-cover"
                    />
                    {showOverlay && (
                      <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                        <Badge variant="secondary">
                          <Eye className="w-3 h-3 mr-1" />
                          AI Analysis
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Region Details */}
      {selectedRegion && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Region Details</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const region = regions.find(r => r.id === selectedRegion);
              if (!region) return null;
              
              return (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Ki-67 Score:</span>
                    <span className="ml-2 font-medium">{region.ki67}%</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Position:</span>
                    <span className="ml-2 font-medium">
                      ({region.x}, {region.y})
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Size:</span>
                    <span className="ml-2 font-medium">
                      {region.width} × {region.height}px
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Region ID:</span>
                    <span className="ml-2 font-medium">#{region.id}</span>
                  </div>
                </div>
              );
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ImageViewer;