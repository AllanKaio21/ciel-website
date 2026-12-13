import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerImg from '../images/banner.png';
import bannerVideo from '../images/banner_video.mp4';
import { ChevronRightIcon, PauseIcon, PlayIcon, VolumeIcon } from './Icons';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const BannerMedia: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || hasError) return;

    videoEl.muted = isMuted;

    if (isPlaying) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      videoEl.pause();
    }
  }, [isPlaying, isMuted, hasError]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  return (
    <figure className="studio-panel overflow-hidden rounded-lg">
      {hasError ? (
        <img
          src={bannerImg}
          alt="Arte oficial do bot de música Ciel"
          className="block aspect-video w-full bg-ciel-recessed object-cover object-center"
        />
      ) : (
        <video
          ref={videoRef}
          src={bannerVideo}
          poster={bannerImg}
          autoPlay={!reducedMotion}
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          aria-label="Animação oficial do banner do bot de música Ciel"
          className="block aspect-video w-full bg-ciel-recessed object-cover object-center"
        />
      )}

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-ciel-recessed px-4 py-2.5 font-mono text-[11px] text-[#A6B0C3]">
        <span>CIEL / DISCORD MUSIC ENGINE</span>

        <div className="flex flex-wrap items-center gap-3">
          {!hasError && (
            <>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Ativar áudio do banner' : 'Silenciar áudio do banner'}
                className="inline-flex items-center gap-1 rounded border border-white/10 bg-ciel-surface px-2 py-0.5 text-[10px] font-medium text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
              >
                <VolumeIcon className={`h-3 w-3 ${isMuted ? 'text-[#647087]' : 'text-ciel-sky'}`} />
                <span>{isMuted ? 'SOM OFF' : 'SOM ON'}</span>
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pausar animação do banner' : 'Reproduzir animação do banner'}
                className="inline-flex items-center gap-1 rounded border border-white/10 bg-ciel-surface px-2 py-0.5 text-[10px] font-medium text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
              >
                {isPlaying ? (
                  <>
                    <PauseIcon className="h-3 w-3 text-ciel-crimson" />
                    <span>PAUSAR</span>
                  </>
                ) : (
                  <>
                    <PlayIcon className="h-3 w-3 text-ciel-sky" />
                    <span>ANIMAR</span>
                  </>
                )}
              </button>
            </>
          )}

          <Link
            to="/recursos"
            className="inline-flex items-center gap-1 text-ciel-sky transition-colors hover:text-white"
          >
            <span>Estúdio DSP</span>
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </figcaption>
    </figure>
  );
};

export default BannerMedia;
