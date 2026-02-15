import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { StatCard } from '@/components/ui/stat-card';
import { CircularProgress } from '@/components/ui/circular-progress';
import { AttendanceBadge } from '@/components/ui/attendance-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, TableIcon, CheckCircle2, XCircle } from 'lucide-react';

export function StudentDashboard() {
  const { user } = useAuth();

  // Dummy data for student
  const attendanceData = {
    percentage: 92,
    presentDays: 46,
    absentDays: 4,
    totalDays: 50,
    todayStatus: 'present' as const,
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />
      
      <div className="page-header">
        <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="page-subtitle">Here's your attendance overview</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Attendance Percentage Card */}
        <Card className="md:col-span-2 lg:col-span-2 shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg font-display">Attendance Percentage</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <CircularProgress value={attendanceData.percentage} size={160} strokeWidth={14} />
          </CardContent>
        </Card>

        {/* Present Count */}
        <StatCard
          title="Days Present"
          value={attendanceData.presentDays}
          subtitle={`out of ${attendanceData.totalDays} working days`}
          icon={CheckCircle2}
          variant="success"
        />

        {/* Absent Count */}
        <StatCard
          title="Days Absent"
          value={attendanceData.absentDays}
          subtitle="Keep up the good work!"
          icon={XCircle}
          variant="danger"
        />
      </div>

      {/* Today's Status */}
      <Card className="mt-6 shadow-card border-0">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-display">Today's Attendance</CardTitle>
          <AttendanceBadge status={attendanceData.todayStatus} size="lg" />
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Your attendance for today has been marked as{' '}
            <span className={attendanceData.todayStatus === 'present' ? 'text-success font-medium' : 'text-destructive font-medium'}>
              {attendanceData.todayStatus === 'present' ? 'Present' : 'Absent'}
            </span>
            .
          </p>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap gap-4">
        <Link to="/calendar">
          <Button size="lg" className="gradient-primary hover:opacity-90">
            <Calendar className="w-5 h-5 mr-2" />
            Calendar View
          </Button>
        </Link>
        <Link to="/view-attendance">
          <Button size="lg" variant="outline">
            <TableIcon className="w-5 h-5 mr-2" />
            Table View
          </Button>
        </Link>
      </div>
    </div>
  );
}
