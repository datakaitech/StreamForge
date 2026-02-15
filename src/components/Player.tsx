'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

declare global {
    interface Window {
        shaka: any;
        player: any;
    }
}

interface PlayerProps {
    src: string;
    drm?: {
        keyId: string;
        key: string;
    } | null;
}

export default function Player({ src, drm }: PlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [player, setPlayer] = useState<any>(null);
    const [isUiLoaded, setIsUiLoaded] = useState(false);

    // Initialize Shaka
    const initApp = async () => {
        // Install built-in polyfills to patch browser incompatibilities.
        window.shaka.polyfill.installAll();

        // Check to see if the browser supports the basic APIs Shaka needs.
        if (window.shaka.Player.isBrowserSupported()) {
            // Everything looks good!
            initPlayer();
        } else {
            // This browser does not have the minimum set of APIs we need.
            console.error('Browser not supported!');
        }
    };

    const initPlayer = async () => {
        if (!videoRef.current || !containerRef.current) return;

        // Create a Player instance.
        const newPlayer = new window.shaka.Player(videoRef.current);

        // Attach player to the window to make it easy to access in the JS console.
        window.player = newPlayer;

        // Listen for error events.
        newPlayer.addEventListener('error', onErrorEvent);

        setPlayer(newPlayer);

        // UI Overlay
        // Note: Shaka UI requires specific DOM structure or manual setup.
        // We will use the standard video controls for now, or Shaka UI if we load the UI lib.
        // For simplicity in this step, we stick to standard controls + our custom overlay if needed.
        // Or better, let's load shaka-player/ui
    };

    const onErrorEvent = (event: any) => {
        // Extract the shaka.util.Error object from the event.
        onError(event.detail);
    };

    const onError = (error: any) => {
        // Log the error.
        console.error('Error code', error.code, 'object', error);
    };

    useEffect(() => {
        if (player && src) {
            const loadStream = async () => {
                // Configure DRM if present
                if (drm) {
                    player.configure({
                        drm: {
                            clearKeys: {
                                [drm.keyId]: drm.key
                            }
                        }
                    });
                } else {
                    player.configure({ drm: { clearKeys: {} } }); // Reset
                }

                console.log('Loading stream:', src);
                try {
                    await player.load(src);
                    console.log('The video has now been loaded!');
                } catch (e) {
                    onError(e);
                }
            };
            loadStream();
        }
    }, [player, src, drm]);

    // Clean up
    useEffect(() => {
        return () => {
            if (player) {
                player.destroy();
            }
        }
    }, [player]);

    return (
        <div ref={containerRef} className="w-full h-full relative bg-black">
            <Script
                src="https://cdnjs.cloudflare.com/ajax/libs/shaka-player/4.7.11/shaka-player.compiled.js"
                strategy="afterInteractive"
                onLoad={() => {
                    console.log("Shaka loaded");
                    initApp();
                }}
            />
            <video
                ref={videoRef}
                className="w-full h-full"
                poster="/poster-placeholder.png" // Optional
                controls
                autoPlay
            />
        </div>
    );
}
