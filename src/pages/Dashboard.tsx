import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Microscope, TrendingUp, Users, FileText, Activity, Target } from 'lucide-react';

const Dashboard = () => {
  // Mock data for demonstration
  const recentAnalyses = [
    { id: 1, filename: 'slide_001.jpg', ki67_score: 15.2, status: 'completed', date: '2025-01-27' },
    { id: 2, filename: 'slide_002.jpg', ki67_score: 8.7, status: 'processing', date: '2025-01-27' },
    { id: 3, filename: 'slide_003.jpg', ki67_score: 22.1, status: 'completed', date: '2025-01-26' },
    { id: 4, filename: 'slide_004.jpg', ki67_score: 12.5, status: 'completed', date: '2025-01-26' },
  ];

  const performanceData = [
    { metric: 'Accuracy', value: 94.2 },
    { metric: 'Precision', value: 91.8 },
    { metric: 'Recall', value: 96.1 },
    { metric: 'F1-Score', value: 93.9 },
  ];

  const ki67Distribution = [
    { range: '0-5%', count: 12, color: '#22c55e' },
    { range: '6-10%', count: 18, color: '#3b82f6' },
    { range: '11-20%', count: 24, color: '#f59e0b' },
    { range: '21-30%', count: 15, color: '#ef4444' },
    { range: '>30%', count: 8, color: '#dc2626' },
  ];

  const weeklyProgress = [
    { day: 'Mon', samples: 12 },
    { day: 'Tue', samples: 15 },
    { day: 'Wed', samples: 8 },
    { day: 'Thu', samples: 22 },
    { day: 'Fri', samples: 18 },
    { day: 'Sat', samples: 5 },
    { day: 'Sun', samples: 3 },
  ];

  return (
    <div className="py-8 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Ki-67 Research Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            AI-powered histopathology analysis for breast cancer research
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          <Activity className="w-4 h-4 mr-1" />
          System Active
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Samples</CardTitle>
            <Microscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Ki-67 Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14.6%</div>
            <p className="text-xs text-muted-foreground">±2.3% std deviation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Model Accuracy</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <Progress value={94.2} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Pathologists & Researchers</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Model Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="metric" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Ki-67 Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Ki-67 Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ki67Distribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {ki67Distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} samples`, 'Count']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {ki67Distribution.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.range}: {item.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Analysis Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Analysis Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="samples" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Analyses */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Recent Analyses</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentAnalyses.map((analysis) => (
              <div key={analysis.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-1">
                  <p className="text-sm font-medium">{analysis.filename}</p>
                  <p className="text-xs text-muted-foreground">{analysis.date}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-sm font-bold">{analysis.ki67_score}%</p>
                  <Badge 
                    variant={analysis.status === 'completed' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {analysis.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;