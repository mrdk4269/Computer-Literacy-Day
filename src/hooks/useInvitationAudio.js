import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages invitation voiceover playback with mobile-safe gesture priming.
 * `prime()` can be called synchronously on pointer/key down so mobile browsers
 * permit `play()` once the seal scan completes.
 */
export function useInvitationAudio(src) {
  const audioRef = useRef(null);
  const unlockedRef = useRef(false);
  const shouldPlayRef = useRef(false);
  const isPrimingRef = useRef(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'paused' | 'ended'

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(src);
      audio.preload = 'auto';
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [src]);

  useEffect(() => {
    const audio = getAudio();

    const handlePlay = () => {
      if (isPrimingRef.current) return;
      setStatus('playing');
    };

    const handlePause = () => {
      if (isPrimingRef.current) return;
      if (!audio.ended) {
        setStatus('paused');
      }
    };

    const handleEnded = () => {
      if (isPrimingRef.current) return;
      shouldPlayRef.current = false;
      setStatus('ended');
    };

    const handleError = () => {
      isPrimingRef.current = false;
      shouldPlayRef.current = false;
      setStatus('paused');
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, [getAudio]);

  const prime = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (unlockedRef.current || shouldPlayRef.current || isPrimingRef.current) {
      return;
    }

    const audio = getAudio();
    isPrimingRef.current = true;
    audio.muted = true;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          unlockedRef.current = true;
          isPrimingRef.current = false;
          audio.muted = false;
          if (!shouldPlayRef.current) {
            audio.pause();
            audio.currentTime = 0;
          }
        })
        .catch(() => {
          isPrimingRef.current = false;
          audio.muted = false;
        });
    } else {
      isPrimingRef.current = false;
      audio.muted = false;
    }
  }, [getAudio]);

  const play = useCallback(() => {
    if (typeof window === 'undefined') return;
    const audio = getAudio();
    shouldPlayRef.current = true;
    isPrimingRef.current = false;
    audio.muted = false;

    if (audio.ended) {
      audio.currentTime = 0;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          unlockedRef.current = true;
          setStatus('playing');
        })
        .catch(() => {
          shouldPlayRef.current = false;
          setStatus('paused');
        });
    }
  }, [getAudio]);

  const pause = useCallback(() => {
    const audio = getAudio();
    shouldPlayRef.current = false;
    isPrimingRef.current = false;
    audio.pause();
    setStatus('paused');
  }, [getAudio]);

  const togglePlayPause = useCallback(() => {
    const audio = getAudio();
    if (!audio.paused && !audio.ended) {
      pause();
    } else {
      play();
    }
  }, [getAudio, pause, play]);

  const replay = useCallback(() => {
    const audio = getAudio();
    audio.currentTime = 0;
    play();
  }, [getAudio, play]);

  return {
    status,
    prime,
    play,
    pause,
    togglePlayPause,
    replay,
  };
}
