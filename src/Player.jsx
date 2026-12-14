import React, {useEffect, useRef, useState} from 'react';

const TRACK_SRC = '/Love-Wave%20to%20Eartah.mp3';

export function Player() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (el) el.volume = 0.45;
    return () => { el?.pause(); };
  }, []);

  async function toggle() {
    const el = audio.current;
    if (!el) return;
    setBusy(true);
    try {
      if (el.paused) {
        setFailed(false);
        await el.play();
      } else {
        el.pause();
      }
    } catch {
      setFailed(true);
      setPlaying(false);
    } finally {
      setBusy(false);
    }
  }

  return <aside className={'player ' + (playing ? 'playing' : '')} aria-label="Audio player">
    <audio
      ref={audio}
      src={TRACK_SRC}
      loop
      preload="metadata"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => { setFailed(true); setPlaying(false); }}
    />
    <div className="mini-disc" aria-hidden="true"/><div className="track"><small>SIDE A — 01</small><span>love.</span><small>{failed ? 'Audio unavailable' : 'wave to earth'}</small></div>
    <div className="bars" aria-hidden="true">{[9,16,11,20,13].map((h,i)=><i key={i} style={{height:h,animationDelay:(-i*.19)+'s'}}/>)}</div>
    <button disabled={busy} onClick={toggle} aria-label={playing ? 'Pause love. by wave to earth' : 'Play love. by wave to earth'} aria-pressed={playing}>{playing ? 'Ⅱ' : '▶'}</button>
  </aside>;
}
