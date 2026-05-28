import { useEffect, useRef, useState } from 'react';

interface LazyFeatureVideoProps {
  poster: string;
  webmSrc: string;
  mp4Src: string;
  label: string;
  className?: string;
}

export const LazyFeatureVideo: React.FC<LazyFeatureVideoProps> = ({
  poster,
  webmSrc,
  mp4Src,
  label,
  className = '',
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;

    if (!wrapper || shouldLoadVideo) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '300px 0px',
        threshold: 0,
      },
    );

    observer.observe(wrapper);

    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <img
        className="aspect-[9/19] w-full object-cover"
        src={poster}
        alt={`Vista previa de ${label} en GymPoint`}
        loading="lazy"
        decoding="async"
      />

      {shouldLoadVideo ? (
        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={`Vista previa de ${label} en GymPoint`}
          onLoadedData={() => setIsVideoReady(true)}
          onCanPlay={() => setIsVideoReady(true)}
        >
          <source src={webmSrc} type="video/webm" />
          <source src={mp4Src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
};
