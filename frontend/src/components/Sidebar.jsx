import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  FileText,
  Briefcase,
  Bookmark,
  Send,
  Zap,
  Settings,
  Users,
  BarChart3,
  ShieldAlert,
  ChevronRight,
} from 'lucide-react';

export function Sidebar({ userRole = 'seeker', className = '' }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const seekerNav = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Browse Jobs', path: '/jobs', icon: Briefcase },
    { name: 'My Applications', path: '/applications', icon: Send },
    { name: 'Saved Jobs', path: '/saved-jobs', icon: Bookmark },
    { name: 'Resumes', path: '/resumes', icon: FileText },
    { name: 'Skills & Profile', path: '/skills', icon: Zap },
    { name: 'User Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

 const adminNav = [
  { name: 'Admin Overview', path: '/admin', icon: ShieldAlert },
  { name: 'Manage Users', path: '/admin/users', icon: Users },
  { name: 'Manage Jobs', path: '/admin/jobs', icon: Briefcase },
  { name: 'Manage Applications', path: '/admin/applications', icon: Send },
  { name: 'Platform Analytics', path: '/admin/analytics', icon: BarChart3 },
  { name: 'Platform Settings', path: '/settings', icon: Settings },
];

  const navItems = userRole === 'admin' ? adminNav : seekerNav;

  return (
    <aside className={`w-64 bg-slate-950 border-r border-slate-800/80 flex flex-col justify-between py-6 ${className}`}>
      <div className="space-y-6">
        {/* Navigation Category Header */}
        <div className="px-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3 px-3">
            {userRole === 'admin' ? 'Admin Portal' : 'Candidate Workspace'}
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 group
                    ${
                      active
                        ? 'bg-brand-600/15 text-brand-400 border border-brand-500/30 shadow-glow font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 transition-colors ${active ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    <span>{item.name}</span>
                  </div>
                  {active && <ChevronRight className="w-3.5 h-3.5 text-brand-400" />}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Upgrade / Quick Info Banner */}
      <div className="px-4">
        <div className="p-4 rounded-2xl glass-card border border-slate-800 text-center space-y-2">
          <div className="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-400 mx-auto flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-white">CareerPilot Pro</h4>
          <p className="text-[11px] text-slate-400 leading-tight">
            Track applications & manage resumes seamlessly.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
