import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { StatCard } from '@/components/ui/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ClipboardCheck, Users, UserCheck, UserX, CalendarDays } from 'lucide-react';
import { getTodayDate } from '@/data/dummyData';

export function StaffDashboard() {
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('1');

  // Dummy data
  const todayStats = {
    totalStudents: 45,
    present: 40,
    absent: 5,
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />
      
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name}!</h1>
        <p className="page-subtitle">Manage attendance for your classes</p>
      </div>

      {/* Today's Date Card */}
      <Card className="mb-6 gradient-primary text-primary-foreground shadow-elevated border-0">
        <CardContent className="py-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary-foreground/20 rounded-xl">
              <CalendarDays className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-primary-foreground/80">Today's Date</p>
              <p className="text-xl font-display font-bold">{getTodayDate()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Period Selector & Mark Attendance */}
        <Card className="md:col-span-2 shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg font-display">Mark Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Select Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Period 1 (9:00 AM - 9:50 AM)</SelectItem>
                  <SelectItem value="2">Period 2 (10:00 AM - 10:50 AM)</SelectItem>
                  <SelectItem value="3">Period 3 (11:00 AM - 11:50 AM)</SelectItem>
                  <SelectItem value="4">Period 4 (12:00 PM - 12:50 PM)</SelectItem>
                  <SelectItem value="5">Period 5 (2:00 PM - 2:50 PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Link to="/mark-attendance">
              <Button className="w-full h-11 gradient-primary hover:opacity-90">
                <ClipboardCheck className="w-5 h-5 mr-2" />
                Mark Attendance
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Today's Summary Cards */}
        <StatCard
          title="Total Students"
          value={todayStats.totalStudents}
          subtitle="In your class"
          icon={Users}
          variant="default"
        />
        
        <StatCard
          title="Present Today"
          value={todayStats.present}
          subtitle={`${Math.round((todayStats.present / todayStats.totalStudents) * 100)}% attendance`}
          icon={UserCheck}
          variant="success"
        />
      </div>

      {/* Absent Students Summary */}
      <Card className="mt-6 shadow-card border-0">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-display">Today's Absent Students</CardTitle>
          <StatCard
            title=""
            value={todayStats.absent}
            icon={UserX}
            variant="danger"
            className="p-3"
          />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['21CS104 - Lakshmi R', '21CS108 - Ravi K', '21CS112 - Priya M', '21CS115 - Karthik S', '21CS120 - Deepa R'].map((student, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="font-medium">{student}</span>
                <span className="text-sm text-muted-foreground">All periods</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
