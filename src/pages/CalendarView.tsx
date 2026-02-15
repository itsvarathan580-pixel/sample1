import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AttendanceBadge } from '@/components/ui/attendance-badge';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DayAttendance {
  date: number;
  status: 'present' | 'absent' | 'holiday' | null;
  periods?: { period: number; status: 'present' | 'absent' }[];
}

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0)); // January 2026
  const [selectedDay, setSelectedDay] = useState<DayAttendance | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Dummy attendance data for the month
  const attendanceData: Record<number, DayAttendance> = {
    2: { date: 2, status: 'present', periods: [{ period: 1, status: 'present' }, { period: 2, status: 'present' }, { period: 3, status: 'present' }, { period: 4, status: 'present' }, { period: 5, status: 'present' }] },
    3: { date: 3, status: 'present', periods: [{ period: 1, status: 'present' }, { period: 2, status: 'present' }, { period: 3, status: 'absent' }, { period: 4, status: 'present' }, { period: 5, status: 'present' }] },
    6: { date: 6, status: 'present', periods: [{ period: 1, status: 'present' }, { period: 2, status: 'present' }, { period: 3, status: 'present' }, { period: 4, status: 'present' }, { period: 5, status: 'present' }] },
    7: { date: 7, status: 'absent', periods: [{ period: 1, status: 'absent' }, { period: 2, status: 'absent' }, { period: 3, status: 'absent' }, { period: 4, status: 'absent' }, { period: 5, status: 'absent' }] },
    8: { date: 8, status: 'present', periods: [{ period: 1, status: 'present' }, { period: 2, status: 'present' }, { period: 3, status: 'present' }, { period: 4, status: 'present' }, { period: 5, status: 'present' }] },
    9: { date: 9, status: 'present', periods: [{ period: 1, status: 'present' }, { period: 2, status: 'present' }, { period: 3, status: 'present' }, { period: 4, status: 'present' }, { period: 5, status: 'present' }] },
    10: { date: 10, status: 'present', periods: [{ period: 1, status: 'present' }, { period: 2, status: 'present' }, { period: 3, status: 'present' }, { period: 4, status: 'present' }, { period: 5, status: 'absent' }] },
  };

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + (direction === 'next' ? 1 : -1)));
  };

  const handleDayClick = (day: number) => {
    const dayData = attendanceData[day];
    if (dayData) {
      setSelectedDay(dayData);
      setIsDialogOpen(true);
    }
  };

  const renderCalendarDays = () => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Weekday headers
    weekdays.forEach((day) => {
      days.push(
        <div key={`header-${day}`} className="p-2 text-center text-sm font-medium text-muted-foreground">
          {day}
        </div>
      );
    });

    // Empty cells before first day
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="p-2" />);
    }

    // Calendar days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayData = attendanceData[day];
      const isWeekend = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).getDay() % 6 === 0;

      days.push(
        <button
          key={day}
          onClick={() => handleDayClick(day)}
          disabled={!dayData}
          className={cn(
            'p-2 h-12 md:h-16 text-center rounded-lg transition-all font-medium',
            isWeekend && 'text-muted-foreground',
            dayData?.status === 'present' && 'bg-success/20 text-success hover:bg-success/30',
            dayData?.status === 'absent' && 'bg-destructive/20 text-destructive hover:bg-destructive/30',
            !dayData && 'hover:bg-muted/50',
            dayData && 'cursor-pointer'
          )}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title flex items-center gap-3">
          <CalendarDays className="w-8 h-8 text-primary" />
          Calendar View
        </h1>
        <p className="page-subtitle">Visual overview of your attendance</p>
      </div>

      {/* Legend */}
      <Card className="mb-6 shadow-card border-0">
        <CardContent className="py-4">
          <div className="flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-success/20 border border-success/30" />
              <span className="text-sm">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-destructive/20 border border-destructive/30" />
              <span className="text-sm">Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted border border-border" />
              <span className="text-sm">No Data</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calendar */}
      <Card className="shadow-card border-0">
        <CardHeader className="flex flex-row items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('prev')}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <CardTitle className="font-display text-xl">{monthName}</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('next')}>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1">
            {renderCalendarDays()}
          </div>
        </CardContent>
      </Card>

      {/* Period Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">
              Attendance Details - {monthName.split(' ')[0]} {selectedDay?.date}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {selectedDay?.periods?.map((period) => (
              <div
                key={period.period}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              >
                <span className="font-medium">Period {period.period}</span>
                <AttendanceBadge status={period.status} size="sm" />
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
