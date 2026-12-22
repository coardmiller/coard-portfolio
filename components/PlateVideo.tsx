import React, { useEffect, useRef } from 'react';

interface PlateVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

/** A silent looping plate. Plays only while on screen, and stays on its poster with Reduce Motion. */
const PlateVideo: React.FC<PlateVideoProps> = ({ src, poster, label, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const update = () => {
      if (visible && !reduceMotion.matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.25 });

    observer.observe(video);
    reduceMotion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      reduceMotion.removeEventListener('change', update);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
};

export default PlateVideo;
