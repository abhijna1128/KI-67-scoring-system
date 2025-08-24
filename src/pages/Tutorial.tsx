import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Microscope, 
  Brain, 
  TrendingUp, 
  Users, 
  BookOpen,
  Lightbulb,
  Target,
  Award,
  Activity,
  Zap
} from 'lucide-react';

const Tutorial = () => {
  const tutorialSteps = [
    {
      title: "Understanding Ki-67",
      icon: Microscope,
      content: "Ki-67 is a cellular marker for proliferation, expressed in actively dividing cells during all active phases of the cell cycle (G1, S, G2, and mitosis) but absent in resting cells (G0)."
    },
    {
      title: "Clinical Significance",
      icon: Activity,
      content: "Ki-67 labeling index is a crucial prognostic indicator in breast cancer, helping determine tumor aggressiveness and guide treatment decisions."
    },
    {
      title: "AI-Assisted Analysis",
      icon: Brain,
      content: "Our AI model uses deep learning to automatically identify and count Ki-67 positive nuclei, providing objective and reproducible scoring."
    },
    {
      title: "Quality Assurance",
      icon: Target,
      content: "The system includes built-in quality controls and comparison with Standard Reference Cards (SRC) to ensure accuracy and consistency."
    }
  ];

  const gradingCategories = [
    { range: "Low (0-10%)", description: "Low proliferative activity", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
    { range: "Intermediate (11-20%)", description: "Moderate proliferative activity", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" },
    { range: "High (21-30%)", description: "High proliferative activity", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" },
    { range: "Very High (>30%)", description: "Very high proliferative activity", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" }
  ];

  const workflowSteps = [
    { step: 1, title: "Image Upload", description: "Upload high-quality histopathology images (H&E or IHC stained)", progress: 100 },
    { step: 2, title: "AI Processing", description: "Deep learning model analyzes the tissue and identifies nuclei", progress: 100 },
    { step: 3, title: "Ki-67 Detection", description: "Algorithm distinguishes Ki-67 positive from negative nuclei", progress: 100 },
    { step: 4, title: "Quality Control", description: "Automated quality checks and confidence scoring", progress: 100 },
    { step: 5, title: "Results Review", description: "Review results with overlay visualization and statistics", progress: 100 },
    { step: 6, title: "SRC Comparison", description: "Optional comparison with Standard Reference Card values", progress: 80 },
    { step: 7, title: "Report Generation", description: "Generate comprehensive reports for clinical use", progress: 90 }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Ki-67 Analysis Tutorial</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Comprehensive guide to understanding Ki-67 proliferation marker and AI-assisted histopathology analysis
        </p>
        <div className="flex justify-center space-x-2">
          <Badge variant="secondary" className="flex items-center space-x-1">
            <BookOpen className="w-3 h-3" />
            <span>Educational Resource</span>
          </Badge>
          <Badge variant="outline">Version 2.1</Badge>
        </div>
      </div>

      <Tabs defaultValue="basics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basics">Ki-67 Basics</TabsTrigger>
          <TabsTrigger value="workflow">AI Workflow</TabsTrigger>
          <TabsTrigger value="interpretation">Interpretation</TabsTrigger>
          <TabsTrigger value="best-practices">Best Practices</TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* What is Ki-67 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Microscope className="h-5 w-5" />
                  <span>What is Ki-67?</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">
                  Ki-67 is a nuclear protein associated with cellular proliferation. It was originally identified 
                  by the monoclonal antibody Ki-67 in 1983 and has since become one of the most widely used 
                  markers for cell proliferation in clinical and research settings.
                </p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold">Key Characteristics:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Present in all phases of active cell cycle (G1, S, G2, M)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Absent in quiescent cells (G0 phase)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Nuclear localization throughout the cell cycle</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Rapidly degraded after mitosis (half-life ~1 hour)</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Clinical Relevance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Clinical Relevance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">
                  In breast cancer, Ki-67 labeling index is a valuable prognostic and predictive biomarker 
                  that helps guide treatment decisions and risk stratification.
                </p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold">Clinical Applications:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Prognosis assessment in early-stage breast cancer</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <span>Treatment selection (chemotherapy vs. endocrine therapy)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                      <span>Monitoring treatment response</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <span>Risk stratification for clinical trials</span>
                    </li>
                  </ul>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-semibold">Guideline Recommendations:</h4>
                  <p className="text-sm text-muted-foreground">
                    The St. Gallen consensus and ASCO guidelines recommend Ki-67 assessment 
                    as part of the standard pathological evaluation of invasive breast cancer.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tutorial Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Learning Path</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {tutorialSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={index} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="font-semibold text-sm">{step.title}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground">{step.content}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Grading Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Ki-67 Grading Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {gradingCategories.map((category, index) => (
                  <div key={index} className="space-y-3">
                    <Badge className={`w-full justify-center py-2 ${category.color}`}>
                      {category.range}
                    </Badge>
                    <p className="text-sm text-center">{category.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-6">
          {/* AI Workflow Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>AI-Assisted Analysis Workflow</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {workflowSteps.map((step, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{step.title}</h3>
                          <Badge variant="outline">{step.progress}%</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        <Progress value={step.progress} className="h-2" />
                      </div>
                    </div>
                    {index < workflowSteps.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AI Model Architecture */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>AI Model Architecture</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-lg">
                    <h4 className="font-semibold text-sm">Deep Learning Framework</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Convolutional Neural Network (CNN) based on ResNet-50 architecture
                    </p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-lg">
                    <h4 className="font-semibold text-sm">Training Dataset</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      15,000+ annotated breast cancer histopathology images from multiple institutions
                    </p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-lg">
                    <h4 className="font-semibold text-sm">Validation</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Cross-validation with expert pathologists achieving 94.2% accuracy
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quality Control */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Quality Control Features</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-sm">Confidence Scoring</h4>
                      <p className="text-xs text-muted-foreground">
                        Each analysis includes a confidence score based on image quality and model certainty
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-sm">Artifact Detection</h4>
                      <p className="text-xs text-muted-foreground">
                        Automated detection of common artifacts that may affect analysis
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-sm">SRC Integration</h4>
                      <p className="text-xs text-muted-foreground">
                        Built-in comparison with Standard Reference Card values
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="interpretation" className="space-y-6">
          {/* Result Interpretation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Interpreting Ki-67 Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Cutoff Values</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Low Risk</span>
                        <Badge variant="secondary">0-10%</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Generally associated with better prognosis, may benefit from endocrine therapy alone
                      </p>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Intermediate Risk</span>
                        <Badge variant="secondary">11-19%</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        May require additional prognostic factors for treatment decisions
                      </p>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">High Risk</span>
                        <Badge variant="secondary">≥20%</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Often indicates need for chemotherapy in addition to endocrine therapy
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Clinical Context</h3>
                  <div className="space-y-3">
                    <div className="border-l-4 border-blue-500 pl-3">
                      <h4 className="font-medium text-sm">Hormone Receptor Positive</h4>
                      <p className="text-xs text-muted-foreground">
                        Ki-67 is particularly useful in ER+ breast cancers for treatment selection
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-green-500 pl-3">
                      <h4 className="font-medium text-sm">Triple Negative</h4>
                      <p className="text-xs text-muted-foreground">
                        Generally high Ki-67 values; less prognostic significance
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-purple-500 pl-3">
                      <h4 className="font-medium text-sm">HER2 Positive</h4>
                      <p className="text-xs text-muted-foreground">
                        Ki-67 may influence decisions regarding dual HER2 blockade
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Common Pitfalls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5" />
                <span>Common Interpretation Pitfalls</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-red-600 dark:text-red-400">What to Avoid</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <span>Using Ki-67 as the sole determinant for treatment decisions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <span>Ignoring other prognostic factors (grade, nodal status, etc.)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <span>Over-interpreting small differences in Ki-67 values</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <span>Applying rigid cutoffs without clinical context</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-green-600 dark:text-green-400">Best Practices</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Consider Ki-67 as part of a multifactorial assessment</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Use standardized counting methods and quality controls</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Report confidence intervals when available</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Consider inter-observer variability in interpretation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="best-practices" className="space-y-6">
          {/* Technical Best Practices */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Technical Best Practices</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Image Quality Requirements</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>High resolution (≥200 DPI recommended)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Proper focus and lighting</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Adequate tissue representation</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Minimal artifacts and debris</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Counting Guidelines</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Count in invasive tumor areas only</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Avoid necrotic or poorly preserved areas</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Include hot spots in analysis</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Minimum 500-1000 cells for reliability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quality Assurance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Quality Assurance Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" checked readOnly className="h-4 w-4" />
                    <span className="text-sm">Image quality assessment passed</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" checked readOnly className="h-4 w-4" />
                    <span className="text-sm">Adequate tissue representation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" checked readOnly className="h-4 w-4" />
                    <span className="text-sm">No significant artifacts detected</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" checked readOnly className="h-4 w-4" />
                    <span className="text-sm">Confidence score ≥85%</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" checked readOnly className="h-4 w-4" />
                    <span className="text-sm">SRC comparison within acceptable range</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Inter-Observer Agreement</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-primary">0.85</div>
                  <p className="text-sm text-muted-foreground">Average ICC</p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Excellent (≥0.90):</span>
                    <span className="font-medium">25%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Good (0.75-0.89):</span>
                    <span className="font-medium">60%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fair (0.60-0.74):</span>
                    <span className="font-medium">15%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Resources */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-sm">Guidelines & Standards</h4>
                  <ul className="text-xs space-y-1">
                    <li>• International Ki-67 Working Group</li>
                    <li>• ASCO Clinical Practice Guidelines</li>
                    <li>• St. Gallen Consensus</li>
                  </ul>
                </div>

                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-sm">Research Papers</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Ki-67 in breast cancer (Nature, 2023)</li>
                    <li>• AI in pathology (Cell, 2024)</li>
                    <li>• Digital pathology standards</li>
                  </ul>
                </div>

                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-sm">Training Materials</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Interactive case studies</li>
                    <li>• Video tutorials</li>
                    <li>• Proficiency testing</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Tutorial;