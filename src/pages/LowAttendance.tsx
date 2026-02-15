import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertTriangle, Download, FileSpreadsheet } from 'lucide-react';
import { lowAttendanceStudents } from '@/data/dummyData';
import { toast } from 'sonner';

export default function LowAttendance() {
  const handleDownloadPDF = () => {
    toast.info('Download PDF - UI only');
  };

  const handleDownloadExcel = () => {
    toast.info('Download Excel - UI only');
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-destructive" />
            Low Attendance Students
          </h1>
          <p className="page-subtitle">Students with attendance below 75%</p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={handleDownloadPDF}>
            <Download className="w-4 h-4 mr-2" />
            PDF
          </Button>
          <Button variant="outline" onClick={handleDownloadExcel}>
            <FileSpreadsheet className="w-4 h-4 mr-2" />
            Excel
          </Button>
        </div>
      </div>

      {/* Alert Banner */}
      <Card className="mb-6 shadow-card border-0 border-l-4 border-l-destructive bg-destructive/5">
        <CardContent className="py-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-destructive" />
            <div>
              <p className="font-semibold text-destructive">
                {lowAttendanceStudents.length} students require attention
              </p>
              <p className="text-sm text-muted-foreground">
                These students have attendance below the required 75% threshold
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Low Attendance Table */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="font-display">Student Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">#</TableHead>
                  <TableHead>Roll No</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead className="text-center">Attendance %</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowAttendanceStudents.map((student, index) => (
                  <TableRow key={student.id} className="bg-destructive/5 hover:bg-destructive/10">
                    <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                    <TableCell className="font-medium">{student.rollNo}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.department}</TableCell>
                    <TableCell className="text-center">
                      <span className="text-destructive font-bold text-lg">
                        {student.attendance}%
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20">
                        <AlertTriangle className="w-3 h-3" />
                        Critical
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {lowAttendanceStudents.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/10 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-success" />
              </div>
              <h3 className="font-semibold text-lg">All Students Meeting Requirements</h3>
              <p className="text-muted-foreground">No students below 75% attendance</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
