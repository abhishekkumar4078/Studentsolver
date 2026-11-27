import React, { useState } from 'react';
import { LayoutDashboard, LogOut, Menu, User as UserIcon, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PageRoute } from '../types/models';
import { StudentSolveLogo } from './Illustrations';

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Study Materials', route: 'materials' },
  { label: 'Question Bank', route: 'questions' },
  { label: 'Tools', route: 'tools' },
  { label: 'Projects', route: 'projects' },
];

export function Navbar() {
  const { route, navigate, firebaseUser, userProfile, isAdmin, logout, siteSettings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (r: PageRoute) => {
    navigate(r);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          aria-label={`${siteSettings.websiteName} Home`}
        >
          <StudentSolveLogo compact />
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-[19px] h-[2.5px] bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Auth / Account action */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {firebaseUser ? (
            <>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => handleNav('admin')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Admin Panel
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNav('profile')}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  route === 'profile'
                    ? 'border-blue-300 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {firebaseUser.photoURL ? (
                  <img
                    src={firebaseUser.photoURL}
                    alt={userProfile?.displayName || 'Profile'}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    {(userProfile?.displayName || firebaseUser.displayName || 'S').charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="max-w-[110px] truncate">
                  {userProfile?.displayName || firebaseUser.displayName || 'Profile'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => void logout()}
                title="Sign Out"
                aria-label="Sign Out"
                className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleNav('login')}
                className="px-4 py-2 rounded-lg border border-blue-200 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => handleNav('signup')}
                className="px-4 py-2 rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                route === item.route ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100 flex flex-col gap-2">
            {firebaseUser ? (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('profile')}
                  className="w-full inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-100 text-slate-800 text-sm font-semibold"
                >
                  <UserIcon className="w-4 h-4" />
                  My Profile
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleNav('admin')}
                    className="w-full inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Admin Panel
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    void logout();
                  }}
                  className="w-full inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-red-600 hover:bg-red-50 text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleNav('login')}
                  className="px-4 py-2.5 rounded-lg border border-blue-200 text-blue-600 text-sm font-semibold"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('signup')}
                  className="px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
