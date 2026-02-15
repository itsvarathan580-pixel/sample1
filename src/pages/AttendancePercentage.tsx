import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CircularProgress } from '@/components/ui/circular-progress';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, BookOpen, TrendingUp } from 'lucide-react';
import { monthlyAttendance } from '@/data/dummyData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AttendancePercentage() {
  // Dummy data for current student
  const studentStats = {
    overall: 92,
    thisMonth: 95,
    lastMonth: 88,
    daysPresent: 46,
    totalDays: 50,
  };

  const subjects = [
    { name: 'Data Structures', attendance: 95, classes: 20 },
    { name: 'Database Systems', attendance: 90, classes: 18 },
    { name: 'Operating Systems', attendance: 88, classes: 16 },
    { name: 'Computer Networks', attendance: 92, classes: 15 },
    { name: 'Software Engineering', attendance: 85, classes: 12 },
  ];

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title">Attendance Percentage</h1>
        <p className="page-subtitle">Your detailed attendance statistics</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Overall Attendance */}
        <Card className="md:col-span-2 shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg font-display">Overall Attendance</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <CircularProgress value={studentStats.overall} size={180} strokeWidth={16} />
          </CardContent>
        </Card>

        {/* This Month */}
        <StatCard
          title="This Month"
          value={`${studentStats.thisMonth}%`}
          subtitle="January 2026"
          icon={CalendarDays}
          variant="success"
          trend={{ value: 7, isPositive: true }}
        />

        {/* Days Attended */}
        <StatCard
          title="Days Attended"
          value={`${studentStats.daysPresent}/${studentStats.totalDays}`}
          subtitle="Working days"
          icon={TrendingUp}
          variant="default"
        />
      </div>

      {/* Monthly Trend */}
      <Card className="mt-6 shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-lg font-display">Monthly Attendance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyAttendance}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  domain={[60, 100]}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="percentage" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 5 }}
                  name="Attendance %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Subject-wise Attendance */}
      <Card className="mt-6 shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-lg font-display flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Subject-wise Attendance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subjects.map((subject, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{subject.name}</span>
                    <span className={`font-bold ${subject.attendance >= 75 ? 'text-success' : 'text-destructive'}`}>
                      {subject.attendance}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        subject.attendance >= 75 ? 'bg-success' : 'bg-destructive'
                      }`}
                      style={{ width: `${subject.attendance}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {subject.classes} classes conducted
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
