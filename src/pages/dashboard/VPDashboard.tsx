import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { StatCard } from '@/components/ui/stat-card';
import { CircularProgress } from '@/components/ui/circular-progress';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, AlertTriangle, Edit, Building2 } from 'lucide-react';
import { departmentStats, lowAttendanceStudents, calculateOverallAttendance } from '@/data/dummyData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function VPDashboard() {
  const { user } = useAuth();
  const overallAttendance = calculateOverallAttendance();

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />
      
      <div className="page-header">
        <h1 className="page-title">Administrative Dashboard</h1>
        <p className="page-subtitle">Overview of college attendance statistics</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Overall Attendance */}
        <Card className="md:col-span-2 shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg font-display">Overall Attendance</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <CircularProgress value={overallAttendance} size={160} strokeWidth={14} />
          </CardContent>
        </Card>

        {/* Total Students */}
        <StatCard
          title="Total Students"
          value={departmentStats.reduce((sum, d) => sum + d.totalStudents, 0)}
          subtitle="Across all departments"
          icon={Users}
          variant="default"
        />

        {/* Low Attendance Alert */}
        <StatCard
          title="Low Attendance"
          value={lowAttendanceStudents.length}
          subtitle="Students below 75%"
          icon={AlertTriangle}
          variant="danger"
        />
      </div>

      {/* Department-wise Statistics */}
      <Card className="mt-6 shadow-card border-0">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-display flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Department-wise Attendance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentStats} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="department" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  tickFormatter={(value) => value.split(' ')[0]}
                />
                <YAxis 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar 
                  dataKey="avgAttendance" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]}
                  name="Avg. Attendance %"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Low Attendance Alerts */}
      <Card className="mt-6 shadow-card border-0 border-l-4 border-l-destructive">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-display flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-5 h-5" />
            Low Attendance Alerts (&lt;75%)
          </CardTitle>
          <Link to="/low-attendance">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lowAttendanceStudents.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center justify-between p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                <div>
                  <span className="font-medium">{student.rollNo}</span>
                  <span className="mx-2 text-muted-foreground">-</span>
                  <span>{student.name}</span>
                </div>
                <span className="text-destructive font-bold">{student.attendance}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Action */}
      <div className="mt-6">
        <Link to="/edit-attendance">
          <Button size="lg" className="gradient-primary hover:opacity-90">
            <Edit className="w-5 h-5 mr-2" />
            Edit Attendance Records
          </Button>
        </Link>
      </div>
    </div>
  );
}
