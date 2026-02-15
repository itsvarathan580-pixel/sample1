import { useAuth } from '@/contexts/AuthContext';
import { StudentDashboard } from './dashboard/StudentDashboard';
import { StaffDashboard } from './dashboard/StaffDashboard';
import { VPDashboard } from './dashboard/VPDashboard';

export default function Dashboard() {
  const { user } = useAuth();

  switch (user?.role) {
    case 'student':
      return <StudentDashboard />;
    case 'staff':
      return <StaffDashboard />;
    case 'vp':
      return <VPDashboard />;
    default:
      return <StudentDashboard />;
  }
}
