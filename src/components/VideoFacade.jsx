import React, { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

export default function VideoFacade({ youtubeId, localSrc, title, poster }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [localSrc]);

  if (!youtubeId && !localSrc) return null;

  return (
    <div className="video-facade-wrap">
      <div className="video-box">
        {localSrc ? (
          <video
            ref={videoRef}
            src={localSrc}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="auto"
            poster={poster || undefined}
            aria-label={title}
          />
        ) : (
          <iframe
            key={youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&playsinline=1&controls=1&modestbranding=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>

      {youtubeId && (
        <div className="video-facade-footer">
          <a
            href={`https://youtu.be/${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="video-facade-yt-link"
          >
            Open on YouTube <ExternalLink size={13} />
          </a>
        </div>
      )}
    </div>
  );
}
