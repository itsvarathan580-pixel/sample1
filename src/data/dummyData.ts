// Dummy student data
export const students = [
  { id: '1', rollNo: '21CS101', name: 'Arun Kumar', department: 'Computer Science', attendance: 92 },
  { id: '2', rollNo: '21CS102', name: 'Priya Devi', department: 'Computer Science', attendance: 85 },
  { id: '3', rollNo: '21CS103', name: 'Vijay Singh', department: 'Computer Science', attendance: 78 },
  { id: '4', rollNo: '21CS104', name: 'Lakshmi R', department: 'Computer Science', attendance: 68 },
  { id: '5', rollNo: '21CS105', name: 'Karthik M', department: 'Computer Science', attendance: 95 },
  { id: '6', rollNo: '21EC101', name: 'Deepa S', department: 'Electronics', attendance: 72 },
  { id: '7', rollNo: '21EC102', name: 'Ramesh K', department: 'Electronics', attendance: 88 },
  { id: '8', rollNo: '21EC103', name: 'Saranya P', department: 'Electronics', attendance: 65 },
  { id: '9', rollNo: '21ME101', name: 'Suresh R', department: 'Mechanical', attendance: 91 },
  { id: '10', rollNo: '21ME102', name: 'Anitha M', department: 'Mechanical', attendance: 74 },
  { id: '11', rollNo: '21EE101', name: 'Gokul V', department: 'Electrical', attendance: 82 },
  { id: '12', rollNo: '21EE102', name: 'Meena K', department: 'Electrical', attendance: 69 },
];

// Attendance records for a month (January 2026)
export const attendanceRecords = [
  { date: '2026-01-02', rollNo: '21CS101', period1: true, period2: true, period3: true, period4: true, period5: true },
  { date: '2026-01-03', rollNo: '21CS101', period1: true, period2: true, period3: false, period4: true, period5: true },
  { date: '2026-01-06', rollNo: '21CS101', period1: true, period2: true, period3: true, period4: true, period5: true },
  { date: '2026-01-07', rollNo: '21CS101', period1: false, period2: true, period3: true, period4: true, period5: true },
  { date: '2026-01-08', rollNo: '21CS101', period1: true, period2: true, period3: true, period4: true, period5: false },
  { date: '2026-01-09', rollNo: '21CS101', period1: true, period2: true, period3: true, period4: true, period5: true },
  { date: '2026-01-10', rollNo: '21CS101', period1: true, period2: true, period3: true, period4: true, period5: true },
];

// Department statistics
export const departmentStats = [
  { department: 'Computer Science', totalStudents: 120, presentToday: 108, avgAttendance: 87 },
  { department: 'Electronics', totalStudents: 95, presentToday: 82, avgAttendance: 79 },
  { department: 'Mechanical', totalStudents: 85, presentToday: 78, avgAttendance: 84 },
  { department: 'Electrical', totalStudents: 75, presentToday: 63, avgAttendance: 76 },
  { department: 'Civil', totalStudents: 65, presentToday: 58, avgAttendance: 82 },
];

// Monthly attendance data
export const monthlyAttendance = [
  { month: 'Aug', percentage: 89 },
  { month: 'Sep', percentage: 85 },
  { month: 'Oct', percentage: 92 },
  { month: 'Nov', percentage: 88 },
  { month: 'Dec', percentage: 86 },
  { month: 'Jan', percentage: 90 },
];

// Low attendance students (below 75%)
export const lowAttendanceStudents = students.filter(s => s.attendance < 75);

// Today's date formatted
export const getTodayDate = () => {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Get attendance for a specific student on a date
export const getStudentAttendance = (rollNo: string, date: string) => {
  return attendanceRecords.find(r => r.rollNo === rollNo && r.date === date);
};

// Calculate overall attendance percentage
export const calculateOverallAttendance = () => {
  const total = students.reduce((sum, s) => sum + s.attendance, 0);
  return Math.round(total / students.length);
};
