import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerImg from '../images/banner.png';
import bannerVideo from '../images/banner_video.mp4';
import { ChevronRightIcon } from './Icons';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const BannerMedia: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || hasError || reducedMotion) return;

    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [hasError, reducedMotion]);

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
          muted
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          aria-label="Animação oficial do banner do bot de música Ciel"
          className="block aspect-video w-full bg-ciel-recessed object-cover object-center"
        />
      )}

      <figcaption className="flex items-center justify-between gap-2 border-t border-white/[0.08] bg-ciel-recessed px-4 py-2.5 font-mono text-[11px] text-[#A6B0C3]">
        <span>CIEL / DISCORD MUSIC ENGINE</span>

        <Link
          to="/recursos"
          className="inline-flex items-center gap-1 text-ciel-sky transition-colors hover:text-white"
        >
          <span>Estúdio DSP</span>
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </Link>
      </figcaption>
    </figure>
  );
};

export default BannerMedia;
