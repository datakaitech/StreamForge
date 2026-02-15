'use client';

import { useState } from 'react';
import Player from '@/components/Player';
import { Play, Settings, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
    const [url, setUrl] = useState('');
    const [manifestUrl, setManifestUrl] = useState('');
    const [drmInfo, setDrmInfo] = useState<{ keyId: string, key: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handlePlay = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setDrmInfo(null);

        if (!url.trim()) return;

        // Parse URL for ClearKey
        // Format: https://example.com/manifest.mpd|drmScheme=clearkey&drmLicense=KEYID:KEY
        // OR manual handled internally by the parsing logic

        const parts = url.split('|');
        const streamUrl = parts[0].trim();

        let keyId = '';
        let key = '';

        // Check manual inputs first via FormData/Form Elements
        const form = e.currentTarget as HTMLFormElement;
        const manualKeyIdInput = form.elements.namedItem('manual-key-id') as HTMLInputElement;
        const manualKeyInput = form.elements.namedItem('manual-key') as HTMLInputElement;

        if (manualKeyIdInput?.value && manualKeyInput?.value) {
            keyId = manualKeyIdInput.value;
            key = manualKeyInput.value;
        } else if (parts.length > 1) {
            // Auto-detect from URL
            const params = new URLSearchParams(parts[1]);
            if (params.get('drmScheme') === 'clearkey') {
                const license = params.get('drmLicense'); // Expecting KEYID:KEY
                if (license && license.includes(':')) {
                    [keyId, key] = license.split(':');
                }
            }
        }

        if (keyId && key) {
            setDrmInfo({ keyId, key });
        }

        setManifestUrl(streamUrl);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-6">

            {/* Input Section */}
            <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-6 backdrop-blur-sm">
                <form onSubmit={handlePlay} className="space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-neutral-400 mb-1.5 uppercase tracking-wider">Stream URL</label>
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://example.com/manifest.mpd|drmScheme=clearkey&drmLicense=KEYID:KEY"
                                className="w-full bg-neutral-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
                            >
                                <Play className="h-4 w-4 fill-current" />
                                Load Stream
                            </button>
                        </div>
                    </div>

                    {/* Manual Keys Toggle */}
                    <details className="group">
                        <summary className="flex items-center gap-2 text-xs font-medium text-neutral-500 cursor-pointer hover:text-neutral-300 w-fit select-none">
                            <Settings className="h-3 w-3" />
                            <span>Manual DRM Configuration</span>
                        </summary>
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pl-1 border-l-2 border-white/5">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Key ID (Hex)"
                                    className="w-full bg-neutral-950/50 border border-white/10 rounded p-2 text-xs text-white font-mono"
                                    name="manual-key-id"
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Key (Hex)"
                                    className="w-full bg-neutral-950/50 border border-white/10 rounded p-2 text-xs text-white font-mono"
                                    name="manual-key"
                                />
                            </div>
                        </div>
                    </details>
                </form>
            </div>

            {/* Player Area */}
            <div className="aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl relative group">
                {manifestUrl ? (
                    <Player src={manifestUrl} drm={drmInfo} />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-600 gap-4">
                        <div className="p-4 rounded-full bg-neutral-900/50 border border-white/5">
                            <Play className="h-8 w-8 opacity-20" />
                        </div>
                        <p className="text-sm font-medium">Enter a URL to start playback</p>
                    </div>
                )}
            </div>

            {/* Error / Info Panel */}
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start gap-3 text-red-400 text-sm">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {/* Stream Info (Placeholder) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InfoCard label="Resolution" value="-" />
                <InfoCard label="Bitrate" value="-" />
                <InfoCard label="Codec" value="-" />
                <InfoCard label="Buffer" value="-" />
            </div>

        </div>
    );
}

function InfoCard({ label, value }: { label: string; value: string }) {
    return (
        <div className="bg-neutral-900/30 border border-white/5 rounded-lg p-3">
            <div className="text-xs text-neutral-500 mb-1">{label}</div>
            <div className="text-sm font-mono text-neutral-300">{value}</div>
        </div>
    )
}
