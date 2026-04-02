import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, PieChart, Wallet } from 'lucide-react';
import { cn } from '../../utils/cn';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/' },
  { icon: ArrowRightLeft, label: 'Transactions', path: '/transactions' },
];

export function Sidebar({ isOpen, setIsOpen }) {
  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-64 transform flex flex-col border-r border-light-border bg-white transition-transform duration-300 lg:static lg:translate-x-0 dark:border-finance-border dark:bg-finance-dark",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center px-6 border-b border-light-border dark:border-finance-border">
          <Wallet className="h-8 w-8 text-finance-primary mr-3" />
          <span className="text-xl font-bold tracking-tight">FinDash</span>
        </div>
        
        <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
          <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-light-muted dark:text-finance-muted px-2">
            Main Menu
          </div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => cn(
                "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive 
                  ? "bg-finance-primary/10 text-finance-primary dark:bg-finance-primary/20" 
                  : "text-light-muted hover:bg-gray-100 hover:text-light-text dark:text-finance-muted dark:hover:bg-finance-border/50 dark:hover:text-finance-text"
              )}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
