import { useAuth } from '@/contexts/AuthContext';
import { Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { user } = useAuth();

  const getRoleBadgeClass = () => {
    switch (user?.role) {
      case 'student':
        return 'role-badge-student';
      case 'staff':
        return 'role-badge-staff';
      case 'vp':
        return 'role-badge-vp';
      default:
        return '';
    }
  };

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'student':
        return 'Student';
      case 'staff':
        return 'Staff';
      case 'vp':
        return 'Vice Principal';
      default:
        return '';
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="hidden md:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">THR</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-primary leading-tight">
                THANTHAI HANS ROEVER COLLEGE
              </h1>
              <p className="text-xs text-muted-foreground">Attendance Portal</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              <DropdownMenuItem>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">Low Attendance Alert</span>
                  <span className="text-xs text-muted-foreground">5 students below 75%</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">Attendance Marked</span>
                  <span className="text-xs text-muted-foreground">Period 3 - CS Department</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-3 pl-4 border-l">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user?.name}</p>
              <span className={`role-badge ${getRoleBadgeClass()}`}>
                {getRoleLabel()}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-semibold">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
