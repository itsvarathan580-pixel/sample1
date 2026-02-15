import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Download, FileSpreadsheet, Users, Building2, CalendarDays } from 'lucide-react';
import { students, departmentStats } from '@/data/dummyData';
import { toast } from 'sonner';

export default function Reports() {
  const [selectedMonth, setSelectedMonth] = useState('01');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const handleDownloadPDF = (reportType: string) => {
    toast.info(`Downloading ${reportType} as PDF - UI only`);
  };

  const handleDownloadExcel = (reportType: string) => {
    toast.info(`Downloading ${reportType} as Excel - UI only`);
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title flex items-center gap-3">
          <FileText className="w-8 h-8 text-primary" />
          Attendance Reports
        </h1>
        <p className="page-subtitle">Generate and download attendance reports</p>
      </div>

      <Tabs defaultValue="monthly" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
          <TabsTrigger value="monthly" className="gap-2">
            <CalendarDays className="w-4 h-4" />
            Monthly
          </TabsTrigger>
          <TabsTrigger value="student" className="gap-2">
            <Users className="w-4 h-4" />
            Student-wise
          </TabsTrigger>
          <TabsTrigger value="class" className="gap-2">
            <Building2 className="w-4 h-4" />
            Class-wise
          </TabsTrigger>
        </TabsList>

        {/* Monthly Report */}
        <TabsContent value="monthly">
          <Card className="shadow-card border-0">
            <CardHeader>
              <CardTitle className="font-display">Monthly Attendance Report</CardTitle>
              <CardDescription>Overview of attendance for the selected month</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="01">January 2026</SelectItem>
                    <SelectItem value="12">December 2025</SelectItem>
                    <SelectItem value="11">November 2025</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleDownloadPDF('Monthly Report')}>
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                  <Button variant="outline" onClick={() => handleDownloadExcel('Monthly Report')}>
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Excel
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Department</TableHead>
                      <TableHead className="text-center">Total Students</TableHead>
                      <TableHead className="text-center">Avg. Attendance</TableHead>
                      <TableHead className="text-center">Working Days</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {departmentStats.map((dept, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{dept.department}</TableCell>
                        <TableCell className="text-center">{dept.totalStudents}</TableCell>
                        <TableCell className="text-center">
                          <span className={dept.avgAttendance >= 75 ? 'text-success font-bold' : 'text-destructive font-bold'}>
                            {dept.avgAttendance}%
                          </span>
                        </TableCell>
                        <TableCell className="text-center">22</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Student-wise Report */}
        <TabsContent value="student">
          <Card className="shadow-card border-0">
            <CardHeader>
              <CardTitle className="font-display">Student-wise Report</CardTitle>
              <CardDescription>Individual attendance records for all students</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="cs">Computer Science</SelectItem>
                    <SelectItem value="ec">Electronics</SelectItem>
                    <SelectItem value="me">Mechanical</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleDownloadPDF('Student Report')}>
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                  <Button variant="outline" onClick={() => handleDownloadExcel('Student Report')}>
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Excel
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead className="text-center">Attendance %</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.slice(0, 8).map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.rollNo}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell>{student.department}</TableCell>
                        <TableCell className="text-center">
                          <span className={student.attendance >= 75 ? 'text-success font-bold' : 'text-destructive font-bold'}>
                            {student.attendance}%
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          {student.attendance >= 75 ? (
                            <span className="text-xs px-2 py-1 bg-success/10 text-success rounded-full">Good</span>
                          ) : (
                            <span className="text-xs px-2 py-1 bg-destructive/10 text-destructive rounded-full">Low</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Class-wise Report */}
        <TabsContent value="class">
          <Card className="shadow-card border-0">
            <CardHeader>
              <CardTitle className="font-display">Class-wise Report</CardTitle>
              <CardDescription>Attendance summary by class and section</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleDownloadPDF('Class Report')}>
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button variant="outline" onClick={() => handleDownloadExcel('Class Report')}>
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  Excel
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {departmentStats.map((dept, index) => (
                  <Card key={index} className="border shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{dept.department}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Students</span>
                          <span className="font-medium">{dept.totalStudents}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Present Today</span>
                          <span className="font-medium text-success">{dept.presentToday}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Avg. Attendance</span>
                          <span className={`font-bold ${dept.avgAttendance >= 75 ? 'text-success' : 'text-destructive'}`}>
                            {dept.avgAttendance}%
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
