'use client';

import { useState } from 'react';
import { Upload, FileText, Play, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PlaylistItem {
    title: string;
    url: string;
}

export default function PlaylistsPage() {
    const [playlist, setPlaylist] = useState<PlaylistItem[]>([]);
    const router = useRouter();

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const text = await file.text();
        const lines = text.split('\n');
        const items: PlaylistItem[] = [];

        let currentTitle = 'Untitled Stream';

        for (let line of lines) {
            line = line.trim();
            if (!line) continue;

            if (line.startsWith('#EXTINF:')) {
                // Parse title
                const parts = line.split(',');
                if (parts.length > 1) {
                    currentTitle = parts.slice(1).join(',').trim();
                }
            } else if (!line.startsWith('#')) {
                // It's a URL
                items.push({ title: currentTitle, url: line });
                currentTitle = 'Untitled Stream'; // Reset for next
            }
        }

        setPlaylist(items);
        // TODO: Persist to DB or localStorage
    };

    const loadStream = (url: string) => {
        // Navigate to dashboard with URL param? 
        // Or better, use a context. For now, we can pass via query param or just copy to clipboard / manual.
        // Let's assume we copy it to the clipboard or redirect.
        // Simple redirect to dashboard:
        // But we need to pass the URL.
        // Let's use window.location or similar for simplicity or query param.
        // Dashboard page doesn't read query param yet.
        // Let's Update DashboardPage to read ?url=... later.
        console.log("Loading", url);
        router.push(`/dashboard?url=${encodeURIComponent(url)}`);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-indigo-200 bg-clip-text text-transparent">
                    Playlists
                </h1>
                <label className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg cursor-pointer transition-colors text-sm font-medium">
                    <Upload className="h-4 w-4" />
                    Upload .m3u
                    <input type="file" accept=".m3u,.m3u8" className="hidden" onChange={handleFileUpload} />
                </label>
            </div>

            {playlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 border border-dashed border-white/10 rounded-xl bg-neutral-900/20">
                    <FileText className="h-12 w-12 text-neutral-600 mb-4" />
                    <p className="text-neutral-400">No playlist loaded. Upload an .m3u file to get started.</p>
                </div>
            ) : (
                <div className="grid gap-2">
                    {playlist.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-neutral-900/50 border border-white/5 rounded-lg hover:border-indigo-500/50 transition-colors group">
                            <div className="flex items-center gap-4 overflow-hidden">
                                <span className="text-neutral-500 font-mono text-sm w-6 text-center">{idx + 1}</span>
                                <span className="font-medium truncate text-neutral-200">{item.title}</span>
                                <span className="text-xs text-neutral-600 truncate max-w-[200px]">{item.url}</span>
                            </div>
                            <button
                                onClick={() => loadStream(item.url)}
                                className="p-2 bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                            >
                                <Play className="h-4 w-4 fill-current" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
