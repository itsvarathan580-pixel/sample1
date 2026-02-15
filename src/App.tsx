import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { MainLayout } from "@/components/layout/MainLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import MarkAttendance from "./pages/MarkAttendance";
import ViewAttendance from "./pages/ViewAttendance";
import AttendancePercentage from "./pages/AttendancePercentage";
import LowAttendance from "./pages/LowAttendance";
import EditAttendance from "./pages/EditAttendance";
import CalendarView from "./pages/CalendarView";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Timetable from "./pages/Timetable";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/mark-attendance" element={<MarkAttendance />} />
              <Route path="/view-attendance" element={<ViewAttendance />} />
              <Route path="/attendance-percentage" element={<AttendancePercentage />} />
              <Route path="/low-attendance" element={<LowAttendance />} />
              <Route path="/edit-attendance" element={<EditAttendance />} />
              <Route path="/calendar" element={<CalendarView />} />
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
