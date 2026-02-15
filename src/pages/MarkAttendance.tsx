import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { CalendarDays, CheckCircle, Users } from 'lucide-react';
import { students, getTodayDate } from '@/data/dummyData';
import { toast } from 'sonner';

export default function MarkAttendance() {
  const [selectedPeriod, setSelectedPeriod] = useState('1');
  const [attendance, setAttendance] = useState<Record<string, boolean>>(
    students.reduce((acc, student) => ({ ...acc, [student.id]: true }), {})
  );

  const handleToggle = (studentId: string) => {
    setAttendance((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const handleSubmit = () => {
    const presentCount = Object.values(attendance).filter(Boolean).length;
    const absentCount = students.length - presentCount;
    toast.success(
      `Attendance marked! Present: ${presentCount}, Absent: ${absentCount}`
    );
  };

  const presentCount = Object.values(attendance).filter(Boolean).length;
  const absentCount = students.length - presentCount;

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title">Mark Attendance</h1>
        <p className="page-subtitle">Record student attendance for today</p>
      </div>

      {/* Date and Period Selection */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="shadow-card border-0 gradient-primary text-primary-foreground">
          <CardContent className="py-4 flex items-center gap-3">
            <CalendarDays className="w-8 h-8" />
            <div>
              <p className="text-xs text-primary-foreground/70">Date</p>
              <p className="font-semibold">{getTodayDate()}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-0">
          <CardContent className="py-4">
            <p className="text-xs text-muted-foreground mb-2">Period</p>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Period 1</SelectItem>
                <SelectItem value="2">Period 2</SelectItem>
                <SelectItem value="3">Period 3</SelectItem>
                <SelectItem value="4">Period 4</SelectItem>
                <SelectItem value="5">Period 5</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="shadow-card border-0">
          <CardContent className="py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Summary</span>
            </div>
            <div className="flex gap-4">
              <span className="text-success font-bold">{presentCount} P</span>
              <span className="text-destructive font-bold">{absentCount} A</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="font-display">Student List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">#</TableHead>
                  <TableHead>Roll No</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-center">Present / Absent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student, index) => (
                  <TableRow key={student.id}>
                    <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                    <TableCell className="font-medium">{student.rollNo}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-3">
                        <span
                          className={`text-sm font-medium ${
                            !attendance[student.id] ? 'text-destructive' : 'text-muted-foreground'
                          }`}
                        >
                          A
                        </span>
                        <Switch
                          checked={attendance[student.id]}
                          onCheckedChange={() => handleToggle(student.id)}
                        />
                        <span
                          className={`text-sm font-medium ${
                            attendance[student.id] ? 'text-success' : 'text-muted-foreground'
                          }`}
                        >
                          P
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-6 flex justify-end">
            <Button onClick={handleSubmit} size="lg" className="gradient-primary hover:opacity-90">
              <CheckCircle className="w-5 h-5 mr-2" />
              Submit Attendance
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
