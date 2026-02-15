import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const routeLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  students: 'Students',
  'mark-attendance': 'Mark Attendance',
  'view-attendance': 'View Attendance',
  'attendance-percentage': 'Attendance Percentage',
  'low-attendance': 'Low Attendance',
  'edit-attendance': 'Edit Attendance',
  calendar: 'Calendar View',
  timetable: 'Timetable',
  reports: 'Reports',
  settings: 'Settings',
};

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center gap-2 text-sm mb-6">
      <Link to="/dashboard" className="breadcrumb-link flex items-center gap-1">
        <Home className="w-4 h-4" />
        <span className="hidden sm:inline">Home</span>
      </Link>
      
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const label = routeLabels[name] || name;

        return (
          <div key={name} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            {isLast ? (
              <span className="font-medium text-foreground">{label}</span>
            ) : (
              <Link to={routeTo} className="breadcrumb-link">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
