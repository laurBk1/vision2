import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';

export const CLOUDINARY_VIDEO_URL =
  'https://res.cloudinary.com/daxjtytdu/video/upload/v1788943646/vison2_lcm5yw.mp4';

export const CLOUDINARY_POSTER_URL =
  'https://res.cloudinary.com/daxjtytdu/video/upload/so_2,f_jpg,q_auto,w_720/v1788943646/vison2_lcm5yw.jpg';

export const CONFIDENTIAL_VIDEO_URL =
  'https://res.cloudinary.com/daxjtytdu/video/upload/v1798681405/VisionEdit-Confidential-4K_czfkih.mp4';

export const CONFIDENTIAL_POSTER_URL =
  'https://res.cloudinary.com/daxjtytdu/video/upload/so_2.2,f_jpg,q_auto,w_720/v1798681405/VisionEdit-Confidential-4K_czfkih.jpg';

interface VideoPlayerProps {
  src?: string;
  poster?: string;
  title?: string;
  initialDuration?: number;
  className?: string;
  aspectClass?: string;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function VideoPlayer({
  src = CLOUDINARY_VIDEO_URL,
  poster = CLOUDINARY_POSTER_URL,
  title = 'VisionEdit — Despre noi',
  initialDuration = 57,
  className = '',
  aspectClass = 'aspect-[9/16]',
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasActivatedSound, setHasActivatedSound] = useState(false);
  const [isHoverPreview, setIsHoverPreview] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration);
  const [loadSrc, setLoadSrc] = useState(false);

  // Sync initial duration if prop changes
  useEffect(() => {
    setDuration(initialDuration);
  }, [initialDuration]);

  // Lazy-load video metadata when player enters viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLoadSrc(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadSrc(true);
          obs.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseEnter = () => {
    if (prefersReducedMotion() || hasActivatedSound || isPlaying) return;
    setLoadSrc(true);
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    setIsMuted(true);
    setIsHoverPreview(true);
    v.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsHoverPreview(false);
      });
  };

  const handleMouseLeave = () => {
    if (isHoverPreview && !hasActivatedSound) {
      const v = videoRef.current;
      if (v) {
        v.pause();
        setIsPlaying(false);
      }
      setIsHoverPreview(false);
    }
  };

  const toggleMainPlay = () => {
    setLoadSrc(true);
    const v = videoRef.current;
    if (!v) return;

    // Dacă rulează doar ca preview muted pe hover, click-ul activează sunetul și continuă redarea
    if (isHoverPreview && !hasActivatedSound) {
      v.muted = false;
      setIsMuted(false);
      setHasActivatedSound(true);
      setIsHoverPreview(false);
      v.play().then(() => setIsPlaying(true)).catch(() => {});
      return;
    }

    if (v.paused || v.ended) {
      if (!hasActivatedSound) {
        v.muted = false;
        setIsMuted(false);
        setHasActivatedSound(true);
      }
      v.play().then(() => setIsPlaying(true)).catch(() => {
        // Fallback dacă browserul blochează audio
        v.muted = true;
        setIsMuted(true);
        v.play().then(() => setIsPlaying(true)).catch(() => {});
      });
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setHasActivatedSound(true);
      setIsHoverPreview(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !duration) return;
    const nextTime = Number(e.target.value);
    v.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (videoRef.current && 'webkitEnterFullscreen' in videoRef.current) {
      (videoRef.current as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden bg-cinema-elevated border border-white/15 rounded-frame select-none ${aspectClass} ${className}`}
    >
      <video
        ref={videoRef}
        src={loadSrc ? src : undefined}
        poster={poster}
        title={title}
        playsInline
        loop={!hasActivatedSound}
        muted={isMuted}
        preload={loadSrc ? 'metadata' : 'none'}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={toggleMainPlay}
        className="w-full h-full object-cover cursor-pointer"
      >
        <p className="text-white text-center p-4 text-sm">
          Browser-ul tău nu suportă redarea video. Te rog actualizează-l.
        </p>
      </video>

      {/* Subtle top scrim + metadata hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/75 via-black/30 to-transparent px-4 pt-3.5 pb-8 flex items-center justify-between text-[11px] font-medium tracking-[0.08em] uppercase text-white/85">
        <span className="truncate pr-2">{title}</span>
        <span className="tabular-nums text-white/70 shrink-0">9:16</span>
      </div>

      {/* Center play trigger (hidden while actively playing with sound) */}
      {(!isPlaying || isHoverPreview) && (
        <button
          type="button"
          onClick={toggleMainPlay}
          aria-label={isHoverPreview ? 'Activează sunetul și redă clipul' : 'Redă videoclipul'}
          className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 hover:bg-black/10 transition-colors cursor-pointer"
        >
          <span className="w-16 h-16 rounded-full bg-cinema/85 border border-white/25 text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            {isHoverPreview ? (
              <Volume2 className="h-6 w-6 text-brand-amber" />
            ) : (
              <Play className="h-6 w-6 ml-0.5 fill-white" />
            )}
          </span>
          {isHoverPreview && (
            <span className="mt-3 px-2.5 py-1 rounded bg-cinema/85 border border-white/15 text-[11px] font-medium tracking-wide text-white">
              Click pentru sunet
            </span>
          )}
        </button>
      )}

      {/* Custom minimal bottom control bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3.5 pt-8 pb-3 transition-opacity duration-200 ${
          isPlaying && !isHoverPreview ? 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        {/* Scrubber */}
        <div className="relative flex items-center h-4 mb-1.5">
          <div className="w-full h-[2px] bg-white/25 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-blue transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-brand-amber opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `${progress}%` }}
          />
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Derulează videoclipul"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between gap-2 text-white">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMainPlay}
              aria-label={isPlaying && !isHoverPreview ? 'Pauză' : 'Redă'}
              className="p-1 text-white/90 hover:text-white transition-colors"
            >
              {isPlaying && !isHoverPreview ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </button>
            <span className="text-[11px] tabular-nums text-white/80 font-medium">
              {formatTime(currentTime)} <span className="text-white/40">/</span> {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activează sunetul' : 'Dezactivează sunetul'}
              className="p-1.5 text-white/85 hover:text-white transition-colors"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-brand-amber" />}
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Ecran complet"
              className="p-1.5 text-white/85 hover:text-white transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}