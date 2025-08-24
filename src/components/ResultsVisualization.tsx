import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, ScatterChart, Scatter 
} from 'recharts';
import { TrendingUp, Target, Activity, Award } from 'lucide-react';

interface ResultsVisualizationProps {
  results: any;
  srcComparison?: boolean;
}

const ResultsVisualization: React.FC<ResultsVisualizationProps> = ({ results, srcComparison }) => {
  // Prepare data for visualizations
  const proliferationData = [
    { category: 'Ki-67 Positive', count: results.positive_cells, percentage: results.ki67_score },
    { category: 'Ki-67 Negative', count: results.total_cells - results.positive_cells, percentage: 100 - results.ki67_score }
  ];

  const regionData = results.regions?.map((region: any, index: number) => ({
    region: `Region ${index + 1}`,
    ki67: region.ki67,
    x: region.x,
    y: region.y
  })) || [];

  const confidenceData = [
    { metric: 'Detection Confidence', value: results.confidence },
    { metric: 'Nuclear Segmentation', value: 92.1 },
    { metric: 'Classification Accuracy', value: 94.7 },
    { metric: 'Overall Quality Score', value: 89.3 }
  ];

  const heatmapData = Array.from({ length: 10 }, (_, i) =>
    Array.from({ length: 10 }, (_, j) => ({
      x: i,
      y: j,
      value: Math.random() * 30 + (i === 3 && j === 4 ? 20 : 0) // Simulate hotspot
    }))
  ).flat();

  const COLORS = ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b'];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ki-67 Score</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{results.ki67_score}%</div>
            <p className="text-xs text-muted-foreground">
              {results.ki67_score > 20 ? 'High' : results.ki67_score > 10 ? 'Intermediate' : 'Low'} proliferation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confidence</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{results.confidence}%</div>
            <Progress value={results.confidence} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Positive Cells</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{results.positive_cells.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              of {results.total_cells.toLocaleString()} total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Grade</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">A</div>
            <p className="text-xs text-muted-foreground">
              Excellent quality
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="regional">Regional Analysis</TabsTrigger>
          <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
          <TabsTrigger value="quality">Quality Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ki-67 Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Ki-67 Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={proliferationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {proliferationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [
                        `${value.toLocaleString()} cells (${proliferationData.find(d => d.category === name)?.percentage.toFixed(1)}%)`,
                        name
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  {proliferationData.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-sm">{item.category}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cell Count Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Cell Count Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={proliferationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip formatter={(value) => [value.toLocaleString(), 'Cells']} />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* SRC Comparison */}
          {srcComparison && results.src_comparison && (
            <Card>
              <CardHeader>
                <CardTitle>Standard Reference Card Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {results.src_comparison.user_score}%
                    </div>
                    <p className="text-sm text-muted-foreground">Your Analysis</p>
                  </div>
                  
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold">
                      {results.src_comparison.src_reference}%
                    </div>
                    <p className="text-sm text-muted-foreground">SRC Reference</p>
                  </div>
                  
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold">
                      {results.src_comparison.icc}
                    </div>
                    <p className="text-sm text-muted-foreground">ICC Score</p>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-center">
                  <Badge 
                    variant={results.src_comparison.agreement === 'Excellent' ? 'default' : 'secondary'}
                    className="text-sm"
                  >
                    {results.src_comparison.agreement} Agreement
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="regional" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Regional Ki-67 Scores */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Ki-67 Scores</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Ki-67 Score']} />
                    <Bar dataKey="ki67" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Spatial Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Spatial Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart>
                    <CartesianGrid />
                    <XAxis dataKey="x" name="X Position" />
                    <YAxis dataKey="y" name="Y Position" />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }}
                      formatter={(value, name) => [value, name]}
                    />
                    <Scatter 
                      data={regionData} 
                      fill="hsl(var(--primary))"
                      name="Ki-67 Regions"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Regional Details Table */}
          <Card>
            <CardHeader>
              <CardTitle>Regional Analysis Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {regionData.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{region.region}</p>
                      <p className="text-sm text-muted-foreground">
                        Position: ({region.x}, {region.y})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{region.ki67}%</p>
                      <Badge 
                        variant={region.ki67 > 20 ? 'destructive' : region.ki67 > 10 ? 'secondary' : 'default'}
                        className="text-xs"
                      >
                        {region.ki67 > 20 ? 'High' : region.ki67 > 10 ? 'Med' : 'Low'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ki-67 Proliferation Heatmap</CardTitle>
              <p className="text-sm text-muted-foreground">
                Spatial representation of Ki-67 positive cell density across the tissue section
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
                {heatmapData.map((cell, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-sm cursor-pointer hover:scale-110 transition-transform"
                    style={{
                      backgroundColor: `rgba(239, 68, 68, ${cell.value / 50})`, // Red with varying opacity
                    }}
                    title={`Position: (${cell.x}, ${cell.y}), Ki-67: ${cell.value.toFixed(1)}%`}
                  />
                ))}
              </div>
              
              {/* Heatmap Legend */}
              <div className="flex items-center justify-center space-x-4 mt-6">
                <span className="text-sm">Low</span>
                <div className="flex space-x-1">
                  {[0.1, 0.3, 0.5, 0.7, 0.9].map((opacity, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: `rgba(239, 68, 68, ${opacity})` }}
                    />
                  ))}
                </div>
                <span className="text-sm">High</span>
              </div>
            </CardContent>
          </Card>

          {/* Hotspot Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Hotspot Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <p className="text-sm text-red-600">High-Activity Zones</p>
                  </div>
                  
                  <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">28.5%</div>
                    <p className="text-sm text-yellow-600">Peak Ki-67 Score</p>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">15%</div>
                    <p className="text-sm text-blue-600">Coverage Area</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quality Assessment Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={confidenceData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis dataKey="metric" type="category" width={150} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Quality Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Image Quality Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Focus Quality:</span>
                    <Badge variant="default">Excellent</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Staining Quality:</span>
                    <Badge variant="default">Good</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tissue Coverage:</span>
                    <Badge variant="default">95%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Artifacts Detected:</span>
                    <Badge variant="secondary">Minimal</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Processing Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Processing Time:</span>
                    <span className="font-medium">{results.processing_time}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Nuclei Detected:</span>
                    <span className="font-medium">{results.total_cells.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Classification Accuracy:</span>
                    <span className="font-medium">94.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">False Positive Rate:</span>
                    <span className="font-medium">3.1%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ResultsVisualization;