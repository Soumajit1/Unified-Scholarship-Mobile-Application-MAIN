"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, UserPlus, CheckSquare, LogOut } from "lucide-react";
import LiquidBackground from "@/components/LiquidBackground";
import TranslateSwitcher from "@/components/TranslateSwitcher";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token || role !== "SYSTEM_ADMIN") {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) return null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  const menuItems = [
    { name: "Overview", path: "/admin", icon: LayoutDashboard },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Assign V.O.", path: "/admin/vo-allotment", icon: UserPlus },
    { name: "Approvals", path: "/admin/approvals", icon: CheckSquare },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <LiquidBackground />
      <style dangerouslySetInnerHTML={{ __html: `
        body { top: 0px !important; position: static !important; }
        .goog-te-banner-frame.skiptranslate,
        iframe.goog-te-banner-frame,
        iframe.skiptranslate { display: none !important; visibility: hidden !important; height: 0 !important; }
      `}} />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Desktop Persistent Sidebar & Mobile Menu Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 liquid-glass-dark text-white transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="relative flex flex-col items-center justify-center p-6 border-b border-white/20 gap-3">
          <button onClick={() => setSidebarOpen(false)} className="absolute top-2 right-2 lg:hidden text-white hover:bg-white/20 p-1 rounded">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
          <img src="/assets/emblem.svg" alt="Ashok Stambha" className="h-16 w-auto brightness-0 invert" />
          <h1 className="text-xl font-bold text-center">Unified Scholarship</h1>
        </div>

        <div className="p-4 flex flex-col gap-2 flex-1 overflow-y-auto">
          <div className="mb-2 px-4 py-2 bg-black/15 border border-white/15 rounded-xl text-sm font-semibold uppercase tracking-wider">
            System Admin
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path || (item.path !== '/admin' && pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                  isActive
                    ? "bg-white/25 text-white shadow-inner backdrop-blur-md"
                    : "hover:bg-white/15 text-white/90"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-white/20 bg-black/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-white/20 transition-colors text-left text-sm"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        
        {/* Mobile App Header with Translate on Top-Left */}
        <header className="lg:hidden liquid-glass border-b border-white/60 p-3 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div>{isMounted && <TranslateSwitcher compact />}</div>
          <div className="flex items-center gap-2">
            <img src="/assets/emblem.svg" alt="Emblem" className="h-7 w-auto" />
            <h1 className="text-sm font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent truncate">Admin Portal</h1>
          </div>
        </header>

        {/* Desktop Header with Translate on Top-Left */}
        <header className="hidden lg:flex liquid-glass border-b border-white/60 px-6 py-3.5 items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            {isMounted && <TranslateSwitcher />}
            <h1 className="text-xl font-semibold text-gray-800">
              {menuItems.find(item => pathname === item.path || (item.path !== '/admin' && pathname.startsWith(item.path)))?.name || "Overview"}
            </h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 lg:pb-8">
          {children}
        </main>

        {/* App-like Bottom Navigation (Mobile Only) */}
        <nav className="lg:hidden fixed bottom-2 left-2 right-2 liquid-glass rounded-2xl z-40 pb-safe">
          <div className="flex items-center justify-around h-16">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path || (item.path !== '/admin' && pathname.startsWith(item.path));
              return (
                <Link key={item.name} href={item.path} className={`flex flex-col items-center gap-1 ${isActive ? 'text-orange-600 font-bold' : 'text-gray-500'}`}>
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px] font-semibold">{item.name}</span>
                </Link>
              );
            })}
            <button onClick={() => setSidebarOpen(true)} className="flex flex-col items-center gap-1 text-gray-500">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              <span className="text-[10px] font-semibold">Menu</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
