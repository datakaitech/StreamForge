import Link from 'next/link';
import { LayoutDashboard, ListMusic, History, User, LogOut, Play } from 'lucide-react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-neutral-950 text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-neutral-900/50 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-white/5">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="h-6 w-6 bg-indigo-600 rounded flex items-center justify-center">
                            <Play className="h-3 w-3 text-white fill-current" />
                        </div>
                        <span className="font-bold tracking-tight">StreamForge</span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <NavLink href="/dashboard" icon={<LayoutDashboard />} label="Player" active />
                    <NavLink href="/dashboard/playlists" icon={<ListMusic />} label="Playlists" />
                    <NavLink href="/dashboard/history" icon={<History />} label="History" />
                    <NavLink href="/dashboard/profile" icon={<User />} label="Profile" />
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button className="flex items-center gap-3 w-full px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Mobile Header (Visible only on small screens) */}
                <header className="h-16 md:hidden border-b border-white/5 flex items-center px-4 justify-between bg-neutral-900/50">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="h-6 w-6 bg-indigo-600 rounded flex items-center justify-center">
                            <Play className="h-3 w-3 text-white fill-current" />
                        </div>
                        <span className="font-bold tracking-tight">StreamForge</span>
                    </Link>
                    {/* Mobile Menu Button Placeholder */}
                    <button className="text-neutral-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </header>

                <div className="flex-1 overflow-auto bg-neutral-950">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavLink({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
    // In a real app, usePathname() to determine active state
    // For now, simple props styling
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all ${active
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
        >
            <div className="h-4 w-4 flex items-center justify-center">
                {icon}
            </div>
            {label}
        </Link>
    );
}

import React from 'react';
