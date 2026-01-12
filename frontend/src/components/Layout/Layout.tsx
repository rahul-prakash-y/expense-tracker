import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Receipt, BarChart3, Menu, X, Wallet } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ToastContainer } from '../ui/ToastContainer';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Transactions', href: '/transactions', icon: Receipt },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm animate-in fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Modern Floating Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-4 left-4 z-50 w-72 rounded-3xl glass-panel transform transition-transform duration-300 ease-out lg:translate-x-0 flex flex-col',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-[120%]',
          'lg:static lg:h-[calc(100vh-2rem)] lg:my-4 lg:ml-4'
        )}
      >
        <div className="h-20 flex items-center px-8">
          <div className="flex items-center gap-3 text-primary-600">
            <div className="bg-primary-500/10 p-2 rounded-xl">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600">
              ExpenseTracker
            </span>
          </div>
          <button 
            className="ml-auto lg:hidden text-gray-500 hover:text-gray-700 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 py-4">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all duration-300 group relative overflow-hidden',
                  isActive
                    ? 'text-primary-700 bg-primary-50/50 shadow-sm'
                    : 'text-gray-600 hover:bg-white/50 hover:text-gray-900'
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-500 rounded-full" />
                )}
                <item.icon className={cn(
                  'w-5 h-5 transition-transform duration-300 group-hover:scale-110',
                  isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-primary-500'
                )} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-gradient-to-br from-primary-500 to-indigo-600 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white/20 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-150" />
            <h4 className="text-sm font-bold mb-1 relative z-10">Pro Tip</h4>
            <p className="text-xs text-primary-50 relative z-10 leading-relaxed">
              Track 50% of your expenses to unlock detailed insights about your spending habits!
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="h-16 flex items-center justify-between px-4 lg:hidden">
          <div className="flex items-center gap-2 text-primary-600">
            <Wallet className="w-6 h-6" />
            <span className="text-lg font-bold">Tracker</span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 -mr-2 text-gray-600 hover:bg-white/50 rounded-xl"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
