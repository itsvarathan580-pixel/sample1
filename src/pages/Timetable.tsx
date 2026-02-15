import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, MapPin, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClassSession {
  subject: string;
  teacher: string;
  room: string;
  type: 'lecture' | 'lab' | 'tutorial' | 'break' | 'lunch';
}

interface TimeSlot {
  time: string;
  duration: string;
  sessions: Record<string, ClassSession | null>;
}

const timetableData: TimeSlot[] = [
  {
    time: '9:00 AM',
    duration: '9:00 - 9:50',
    sessions: {
      Monday: { subject: 'Data Structures', teacher: 'Dr. Priya S.', room: 'Room 301', type: 'lecture' },
      Tuesday: { subject: 'Database Systems', teacher: 'Prof. Ramesh K.', room: 'Room 204', type: 'lecture' },
      Wednesday: { subject: 'Operating Systems', teacher: 'Dr. Suresh M.', room: 'Room 301', type: 'lecture' },
      Thursday: { subject: 'Computer Networks', teacher: 'Dr. Anitha R.', room: 'Room 105', type: 'lecture' },
      Friday: { subject: 'Software Engineering', teacher: 'Prof. Kumar V.', room: 'Room 301', type: 'lecture' },
    },
  },
  {
    time: '10:00 AM',
    duration: '10:00 - 10:50',
    sessions: {
      Monday: { subject: 'Database Systems', teacher: 'Prof. Ramesh K.', room: 'Room 204', type: 'lecture' },
      Tuesday: { subject: 'Data Structures', teacher: 'Dr. Priya S.', room: 'Room 301', type: 'lecture' },
      Wednesday: { subject: 'Computer Networks', teacher: 'Dr. Anitha R.', room: 'Room 105', type: 'lecture' },
      Thursday: { subject: 'Operating Systems', teacher: 'Dr. Suresh M.', room: 'Room 301', type: 'lecture' },
      Friday: { subject: 'Database Systems', teacher: 'Prof. Ramesh K.', room: 'Lab 2', type: 'lab' },
    },
  },
  {
    time: '11:00 AM',
    duration: '11:00 - 11:50',
    sessions: {
      Monday: { subject: 'Operating Systems', teacher: 'Dr. Suresh M.', room: 'Room 301', type: 'lecture' },
      Tuesday: { subject: 'Software Engineering', teacher: 'Prof. Kumar V.', room: 'Room 204', type: 'lecture' },
      Wednesday: { subject: 'Data Structures Lab', teacher: 'Dr. Priya S.', room: 'Lab 1', type: 'lab' },
      Thursday: { subject: 'Database Systems', teacher: 'Prof. Ramesh K.', room: 'Room 204', type: 'lecture' },
      Friday: { subject: 'Computer Networks', teacher: 'Dr. Anitha R.', room: 'Room 105', type: 'lecture' },
    },
  },
  {
    time: '12:00 PM',
    duration: '12:00 - 12:50',
    sessions: {
      Monday: { subject: 'Computer Networks', teacher: 'Dr. Anitha R.', room: 'Room 105', type: 'lecture' },
      Tuesday: { subject: 'Operating Systems Lab', teacher: 'Dr. Suresh M.', room: 'Lab 3', type: 'lab' },
      Wednesday: { subject: 'Data Structures Lab', teacher: 'Dr. Priya S.', room: 'Lab 1', type: 'lab' },
      Thursday: { subject: 'Tutorial Session', teacher: 'Dr. Priya S.', room: 'Room 301', type: 'tutorial' },
      Friday: { subject: 'Software Engineering', teacher: 'Prof. Kumar V.', room: 'Room 301', type: 'lecture' },
    },
  },
  {
    time: '1:00 PM',
    duration: '1:00 - 2:00',
    sessions: {
      Monday: { subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'lunch' },
      Tuesday: { subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'lunch' },
      Wednesday: { subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'lunch' },
      Thursday: { subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'lunch' },
      Friday: { subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'lunch' },
    },
  },
  {
    time: '2:00 PM',
    duration: '2:00 - 2:50',
    sessions: {
      Monday: { subject: 'Software Engineering', teacher: 'Prof. Kumar V.', room: 'Room 301', type: 'lecture' },
      Tuesday: { subject: 'Computer Networks Lab', teacher: 'Dr. Anitha R.', room: 'Lab 4', type: 'lab' },
      Wednesday: { subject: 'Database Systems', teacher: 'Prof. Ramesh K.', room: 'Room 204', type: 'lecture' },
      Thursday: { subject: 'Data Structures', teacher: 'Dr. Priya S.', room: 'Room 301', type: 'lecture' },
      Friday: { subject: 'Operating Systems', teacher: 'Dr. Suresh M.', room: 'Room 301', type: 'lecture' },
    },
  },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const getSessionStyle = (type: ClassSession['type']) => {
  switch (type) {
    case 'lecture':
      return 'bg-primary/10 border-primary/30 hover:bg-primary/20';
    case 'lab':
      return 'bg-success/10 border-success/30 hover:bg-success/20';
    case 'tutorial':
      return 'bg-warning/10 border-warning/30 hover:bg-warning/20';
    case 'lunch':
      return 'bg-muted border-border';
    case 'break':
      return 'bg-muted/50 border-border';
    default:
      return 'bg-card border-border';
  }
};

const getTypeLabel = (type: ClassSession['type']) => {
  switch (type) {
    case 'lecture':
      return 'Lecture';
    case 'lab':
      return 'Practical';
    case 'tutorial':
      return 'Tutorial';
    case 'lunch':
      return 'Break';
    default:
      return '';
  }
};

export default function Timetable() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title flex items-center gap-3">
          <Clock className="w-8 h-8 text-primary" />
          Class Timetable
        </h1>
        <p className="page-subtitle">Weekly schedule for Computer Science - Semester 5</p>
      </div>

      {/* Legend */}
      <Card className="mb-6 shadow-card border-0">
        <CardContent className="py-4">
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-primary/10 border border-primary/30" />
              <span className="text-sm">Lecture</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-success/10 border border-success/30" />
              <span className="text-sm">Lab / Practical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-warning/10 border border-warning/30" />
              <span className="text-sm">Tutorial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted border border-border" />
              <span className="text-sm">Break</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mobile View - Day Tabs */}
      <div className="md:hidden">
        <Tabs value={selectedDay} onValueChange={setSelectedDay}>
          <TabsList className="grid grid-cols-5 mb-4">
            {days.map((day) => (
              <TabsTrigger
                key={day}
                value={day}
                className={cn(day === today && 'ring-2 ring-primary ring-offset-2')}
              >
                {day.slice(0, 3)}
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((day) => (
            <TabsContent key={day} value={day} className="space-y-3">
              {timetableData.map((slot, index) => {
                const session = slot.sessions[day];
                if (!session) return null;

                return (
                  <Card
                    key={index}
                    className={cn('border shadow-sm transition-colors', getSessionStyle(session.type))}
                  >
                    <CardContent className="py-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <span className="font-semibold">{session.subject}</span>
                          </div>
                          {session.teacher && (
                            <p className="text-sm text-muted-foreground">{session.teacher}</p>
                          )}
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {slot.duration}
                            </span>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              {session.room}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs px-2 py-1 rounded-full bg-background/50 text-muted-foreground">
                          {getTypeLabel(session.type)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Desktop View - Full Table */}
      <Card className="hidden md:block shadow-card border-0">
        <CardHeader>
          <CardTitle className="font-display">Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="p-3 text-left font-semibold border-b bg-muted/50 w-28">Time</th>
                  {days.map((day) => (
                    <th
                      key={day}
                      className={cn(
                        'p-3 text-center font-semibold border-b bg-muted/50',
                        day === today && 'bg-primary/10 text-primary'
                      )}
                    >
                      {day}
                      {day === today && (
                        <span className="ml-2 text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-full">
                          Today
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timetableData.map((slot, rowIndex) => (
                  <tr key={rowIndex}>
                    <td className="p-2 border-b text-sm font-medium text-muted-foreground whitespace-nowrap">
                      {slot.duration}
                    </td>
                    {days.map((day) => {
                      const session = slot.sessions[day];
                      if (!session) {
                        return <td key={day} className="p-2 border-b" />;
                      }

                      return (
                        <td key={day} className="p-2 border-b">
                          <div
                            className={cn(
                              'p-3 rounded-lg border transition-colors min-h-[80px]',
                              getSessionStyle(session.type)
                            )}
                          >
                            <p className="font-medium text-sm leading-tight">{session.subject}</p>
                            {session.teacher && (
                              <p className="text-xs text-muted-foreground mt-1">{session.teacher}</p>
                            )}
                            <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              {session.room}
                            </div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Today's Classes Quick View */}
      <Card className="mt-6 shadow-card border-0 gradient-primary text-primary-foreground">
        <CardContent className="py-6">
          <h3 className="font-display font-bold text-lg mb-4">Today's Highlights</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="bg-primary-foreground/10 rounded-lg p-4">
              <p className="text-sm text-primary-foreground/70">Total Classes</p>
              <p className="text-2xl font-bold">5</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg p-4">
              <p className="text-sm text-primary-foreground/70">Lab Sessions</p>
              <p className="text-2xl font-bold">1</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg p-4">
              <p className="text-sm text-primary-foreground/70">Next Class</p>
              <p className="text-lg font-bold">Data Structures</p>
              <p className="text-xs text-primary-foreground/70">Room 301 • 10:00 AM</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
