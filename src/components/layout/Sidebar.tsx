import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Eye,
  BarChart3,
  AlertTriangle,
  Edit,
  Calendar,
  FileText,
  Settings,
  LogOut,
  X,
  GraduationCap,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Array<'student' | 'staff' | 'vp'>;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['student', 'staff', 'vp'] },
  { label: 'Students', href: '/students', icon: Users, roles: ['staff', 'vp'] },
  { label: 'Mark Attendance', href: '/mark-attendance', icon: ClipboardCheck, roles: ['staff'] },
  { label: 'View Attendance', href: '/view-attendance', icon: Eye, roles: ['student', 'staff', 'vp'] },
  { label: 'Attendance %', href: '/attendance-percentage', icon: BarChart3, roles: ['student', 'staff', 'vp'] },
  { label: 'Low Attendance', href: '/low-attendance', icon: AlertTriangle, roles: ['staff', 'vp'] },
  { label: 'Edit Attendance', href: '/edit-attendance', icon: Edit, roles: ['vp'] },
  { label: 'Calendar View', href: '/calendar', icon: Calendar, roles: ['student', 'vp'] },
  { label: 'Timetable', href: '/timetable', icon: Clock, roles: ['student', 'staff', 'vp'] },
  { label: 'Reports', href: '/reports', icon: FileText, roles: ['staff', 'vp'] },
  { label: 'Settings', href: '/settings', icon: Settings, roles: ['student', 'staff', 'vp'] },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const filteredNavItems = navItems.filter(
    (item) => user && item.roles.includes(user.role)
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/50 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 bg-sidebar transition-transform duration-300 md:static md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo Section */}
          <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-sidebar-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display font-bold text-sidebar-foreground text-sm leading-tight">
                  THR COLLEGE
                </h2>
                <p className="text-xs text-sidebar-foreground/60">Attendance</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-sidebar-foreground hover:bg-sidebar-accent"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {filteredNavItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={cn('nav-link', isActive && 'active')}
                      onClick={onClose}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={logout}
              className="nav-link w-full text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
