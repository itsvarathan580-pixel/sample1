import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AttendanceBadge } from '@/components/ui/attendance-badge';
import { Search, Filter } from 'lucide-react';
import { attendanceRecords, students } from '@/data/dummyData';

export default function ViewAttendance() {
  const [rollNo, setRollNo] = useState('21CS101');
  const [selectedMonth, setSelectedMonth] = useState('01');
  const [selectedYear, setSelectedYear] = useState('2026');

  const studentInfo = students.find((s) => s.rollNo === rollNo);

  // Filter records for selected student and month
  const filteredRecords = attendanceRecords.filter(
    (record) =>
      record.rollNo === rollNo &&
      record.date.startsWith(`${selectedYear}-${selectedMonth}`)
  );

  const handleSearch = () => {
    // In real app, this would fetch data
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title">View Attendance</h1>
        <p className="page-subtitle">Check attendance records by date or month</p>
      </div>

      {/* Filters */}
      <Card className="mb-6 shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-lg font-display flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Search Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Roll Number</label>
              <Input
                placeholder="Enter roll number"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Month</label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="01">January</SelectItem>
                  <SelectItem value="02">February</SelectItem>
                  <SelectItem value="03">March</SelectItem>
                  <SelectItem value="04">April</SelectItem>
                  <SelectItem value="05">May</SelectItem>
                  <SelectItem value="06">June</SelectItem>
                  <SelectItem value="07">July</SelectItem>
                  <SelectItem value="08">August</SelectItem>
                  <SelectItem value="09">September</SelectItem>
                  <SelectItem value="10">October</SelectItem>
                  <SelectItem value="11">November</SelectItem>
                  <SelectItem value="12">December</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Year</label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleSearch} className="w-full gradient-primary hover:opacity-90">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Student Info */}
      {studentInfo && (
        <Card className="mb-6 shadow-card border-0">
          <CardContent className="py-4">
            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-semibold">{studentInfo.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Roll No</p>
                <p className="font-semibold">{studentInfo.rollNo}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-semibold">{studentInfo.department}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Overall Attendance</p>
                <p className={`font-semibold ${studentInfo.attendance >= 75 ? 'text-success' : 'text-destructive'}`}>
                  {studentInfo.attendance}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Attendance Table */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="font-display">Attendance Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-center">Period 1</TableHead>
                  <TableHead className="text-center">Period 2</TableHead>
                  <TableHead className="text-center">Period 3</TableHead>
                  <TableHead className="text-center">Period 4</TableHead>
                  <TableHead className="text-center">Period 5</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {new Date(record.date).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </TableCell>
                      {[record.period1, record.period2, record.period3, record.period4, record.period5].map(
                        (status, i) => (
                          <TableCell key={i} className="text-center">
                            <AttendanceBadge
                              status={status ? 'present' : 'absent'}
                              size="sm"
                              showIcon={false}
                            />
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No records found for the selected filters
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
