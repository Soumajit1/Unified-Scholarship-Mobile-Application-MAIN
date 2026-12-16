"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Menu, X, LogOut, LayoutDashboard, User, FileText, 
  CheckSquare, MessageSquare, ListChecks, Users, CheckCircle, BarChart, Languages, ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import LiquidBackground from '@/components/LiquidBackground';

export default function AppLayoutWrapper({ children }) {
  const [role, setRole] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const storedRole = localStorage.getItem('role') || 'STUDENT';
      setRole(storedRole);

      // Load Google Translate script dynamically to avoid React hydration mismatch
      if (!window.googleTranslateElementInit) {
        window.googleTranslateElementInit = () => {
          new window.google.translate.TranslateElement({ 
            pageLanguage: 'en',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
          }, 'google_translate_element');
        };
        const script = document.createElement('script');
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, [pathname]);

  const handleLogout = () => {
    let activePersonal = {};
    try { activePersonal = JSON.parse(localStorage.getItem('student_personal') || '{}'); } catch(e) {}
    if (activePersonal.email && role === 'STUDENT') {
      const usersDb = JSON.parse(localStorage.getItem('users_db') || '{}');
      usersDb[activePersonal.email] = {
        personal: localStorage.getItem('student_personal'),
        education: localStorage.getItem('student_education'),
        documents: localStorage.getItem('student_documents'),
        applied: localStorage.getItem('student_applied_scholarships'),
        role: 'STUDENT',
        status: usersDb[activePersonal.email]?.status || 'ACTIVE'
      };
      localStorage.setItem('users_db', JSON.stringify(usersDb));
    }
    
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  // Hide the sidebar on auth pages AND on /admin (which has its own dedicated layout)
  const hideOnRoutes = ['/', '/login', '/signup'];
  if (hideOnRoutes.includes(pathname) || pathname.startsWith('/admin')) {
    return <>{children}</>;
  }

  const NavLinks = () => {
    if (role === 'VERIFYING_OFFICER') {
      return (
        <>
          <Link href="/officer" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname === '/officer' ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
            <ListChecks className="h-5 w-5" /> Applications 
          </Link>
          <Link href="/officer/history" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/officer/history') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
            <CheckSquare className="h-5 w-5" /> Verification History 
          </Link>
        </>
      );
    }
    
    if (role === 'SYSTEM_ADMIN') {
      return (
        <>
          <Link href="/admin/users" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/admin/users') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
            <Users className="h-5 w-5" /> User Management 
          </Link>
          <Link href="/admin/vo-allotment" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/admin/vo-allotment') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
            <User className="h-5 w-5" /> Allocate V.O. 
          </Link>
          <Link href="/admin/approvals" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/admin/approvals') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
            <CheckCircle className="h-5 w-5" /> Final Approval 
          </Link>
          <Link href="/admin" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname === '/admin' ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
            <BarChart className="h-5 w-5" /> Dashboard 
          </Link>
        </>
      );
    }

    // Default to STUDENT
    return (
      <>
        <Link href="/dashboard" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname === '/dashboard' ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <LayoutDashboard className="h-5 w-5" /> Dashboard 
        </Link>
        <Link href="/profile" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/profile') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <User className="h-5 w-5" /> Update Account 
        </Link>
        <Link href="/eligibility" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/eligibility') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <ShieldCheck className="h-5 w-5" /> Check Eligibility 
        </Link>
        <Link href="/apply" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/apply') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <FileText className="h-5 w-5" /> Apply Scholarship 
        </Link>
        <Link href="/status" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/status') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <CheckSquare className="h-5 w-5" /> Application Status 
        </Link>
        <Link href="/chat" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/chat') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <MessageSquare className="h-5 w-5" /> Jago Chatbot 
        </Link>
        <Link href="/faq" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/faq') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <MessageSquare className="h-5 w-5" /> FAQ 
        </Link>
        <Link href="/contact" onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname.includes('/contact') ? 'bg-white/25 text-white shadow-inner backdrop-blur-md font-semibold' : 'hover:bg-white/15'}`}> 
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 
          Contact Us 
        </Link>
      </>
    );
  };

  const studentTabs = [
    { href: '/dashboard', label: 'Home', icon: LayoutDashboard, match: pathname === '/dashboard' },
    { href: '/eligibility', label: 'Eligibility', icon: ShieldCheck, match: pathname.includes('/eligibility') },
    { href: '/apply', label: 'Apply', icon: FileText, match: pathname.includes('/apply') },
    { href: '/status', label: 'Status', icon: CheckSquare, match: pathname.includes('/status') },
    { href: '/profile', label: 'Profile', icon: User, match: pathname.includes('/profile') },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <LiquidBackground />

      {/* Google Translate Script & Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .goog-te-gadget { font-size: 0px !important; color: transparent !important; }
          .goog-te-gadget img { display: none !important; }
          .goog-te-gadget .goog-logo-link { display: none !important; }
          .goog-te-combo { 
            padding: 4px; 
            background: transparent; 
            border: none;
            color: #374151 !important; 
            font-size: 14px !important; 
            cursor: pointer;
            outline: none;
            min-width: 150px;
          }
          body { top: 0 !important; }
          .skiptranslate iframe { display: none !important; }
        `
      }} />

      {/* Responsive Google Translate (Fixed in Top Right - Liquid Glass Badge) */}
      {isMounted && (
        <div className="fixed top-2 right-2 lg:top-4 lg:right-4 z-[60] flex items-center gap-1 lg:gap-2 liquid-glass px-2 py-1 lg:px-3 lg:py-1.5 rounded-xl transform scale-75 lg:scale-100 origin-right">
          <Languages className="h-4 w-4 lg:h-5 lg:w-5 text-orange-600 hidden sm:block" />
          <div id="google_translate_element"></div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar (Left Panel) - Liquid Frosted Gradient */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 liquid-glass-dark text-white transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="relative flex flex-col items-center justify-center p-6 border-b border-white/20 gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)} className="absolute top-2 right-2 lg:hidden text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </Button>
          <img src="/assets/emblem.svg" alt="Ashok Stambha" className="h-16 w-auto brightness-0 invert drop-shadow" />
          <h1 className="text-xl font-bold text-center tracking-tight">Unified Scholarship</h1>
        </div>
        
        <div className="p-4 flex flex-col gap-1.5 h-[calc(100vh-220px)] overflow-y-auto">
          <div className="mb-3 px-4 py-2 bg-black/15 backdrop-blur-md border border-white/15 rounded-xl text-xs font-bold uppercase tracking-wider">
            {role ? role.replace('_', ' ') : 'STUDENT'} PANEL
          </div>
          <NavLinks />
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-white/20 bg-black/10 backdrop-blur-md">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-white/20 transition-all text-left font-medium"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        
        {/* App-like Mobile Header - Symmetrical Liquid Glass */}
        <header className="lg:hidden liquid-glass border-b border-white/60 p-3 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div className="w-10"></div>
          <div className="flex items-center gap-2">
            <img src="/assets/emblem.svg" alt="Emblem" className="h-8 w-auto" />
            <h1 className="text-base font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent truncate">
              Scholarship Portal
            </h1>
          </div>
          <div className="w-10 flex justify-end"></div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 lg:pb-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>

        {/* App-like Liquid Glass Bottom Navigation (Mobile Only) */}
        <nav className="lg:hidden fixed bottom-2 left-2 right-2 liquid-glass rounded-2xl z-40 pb-safe">
          <div className="flex items-center justify-around h-16 px-1">
            {role === 'VERIFYING_OFFICER' ? (
              <>
                <Link href="/officer" className={`relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors ${pathname === '/officer' ? 'text-orange-600' : 'text-gray-500'}`}>
                  {pathname === '/officer' && <motion.span layoutId="bottomNavPill" className="absolute inset-0 bg-orange-500/10 rounded-xl -z-10" />}
                  <ListChecks className="h-5 w-5" />
                  <span className="text-[10px] font-semibold">Apps</span>
                </Link>
                <Link href="/officer/history" className={`relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors ${pathname.includes('/officer/history') ? 'text-orange-600' : 'text-gray-500'}`}>
                  {pathname.includes('/officer/history') && <motion.span layoutId="bottomNavPill" className="absolute inset-0 bg-orange-500/10 rounded-xl -z-10" />}
                  <CheckSquare className="h-5 w-5" />
                  <span className="text-[10px] font-semibold">History</span>
                </Link>
                <button onClick={() => setSidebarOpen(true)} className="flex flex-col items-center gap-1 px-3 py-1.5 text-gray-500">
                  <Menu className="h-5 w-5" />
                  <span className="text-[10px] font-semibold">Menu</span>
                </button>
              </>
            ) : (
              <>
                {studentTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Link
                      key={tab.href}
                      href={tab.href}
                      className={`relative flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-colors ${tab.match ? 'text-orange-600' : 'text-gray-500 hover:text-orange-500'}`}
                    >
                      {tab.match && (
                        <motion.span
                          layoutId="bottomNavPill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 bg-gradient-to-tr from-orange-500/15 to-red-500/10 border border-orange-200/60 rounded-xl -z-10"
                        />
                      )}
                      <Icon className="h-5 w-5" />
                      <span className="text-[10px] font-semibold">{tab.label}</span>
                    </Link>
                  );
                })}
                <button onClick={() => setSidebarOpen(true)} className="flex flex-col items-center gap-0.5 px-2 py-1.5 text-gray-500">
                  <Menu className="h-5 w-5" />
                  <span className="text-[10px] font-semibold">Menu</span>
                </button>
              </>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
