import { NavLink } from 'react-router-dom';
import { Home, Compass, Gift, Wallet, User } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function BottomNav() {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/activity', icon: Compass, label: 'Activity' },
    { to: '/promotion', icon: Gift, label: 'Promotion' },
    { to: '/wallet', icon: Wallet, label: 'Wallet' },
    { to: '/account', icon: User, label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] h-[65px] bg-surface border-t border-border z-50 flex items-center justify-around px-2 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center w-16 h-16 transition-colors duration-200',
                isActive ? 'text-primary' : 'text-muted hover:text-foreground'
              )
            }
          >
            <Icon size={24} className="mb-1" strokeWidth={2.5} />
            <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
