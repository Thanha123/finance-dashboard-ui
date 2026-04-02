import React from 'react';
import { Menu, Sun, Moon, Shield } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Select } from '../ui/Select';
import { cn } from '../../utils/cn';

export function Header({ onMenuClick }) {
  const { role, setRole, isDarkMode, toggleDarkMode } = useFinanceStore();

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-x-4 border-b border-light-border bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 dark:border-finance-border dark:bg-finance-dark">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-light-muted hover:text-light-text lg:hidden dark:text-finance-muted dark:hover:text-finance-text"
        onClick={onMenuClick}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1 items-center">
          {/* Could put a search bar here if wanted globally */}
        </div>
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <div className="flex items-center gap-x-2">
            <Shield className="h-4 w-4 text-finance-primary" />
            <Select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="w-32 h-8 py-1 text-sm bg-transparent border-0 ring-1 ring-inset ring-light-border dark:ring-finance-border"
            >
              <option value="VIEWER">Viewer</option>
              <option value="ADMIN">Admin</option>
            </Select>
          </div>
          
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-light-border dark:lg:bg-finance-border" aria-hidden="true" />

          <button
            onClick={toggleDarkMode}
            className={cn(
              "rounded-full p-1.5 transition-colors",
              isDarkMode ? "bg-finance-border text-yellow-400" : "bg-gray-100 text-gray-500 hover:text-gray-900"
            )}
            title="Toggle theme"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
