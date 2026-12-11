import React, {useEffect, useRef, useState} from 'react';

export function Player() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => () => { audio.current?.close(); }, []);
  async function toggle() {
    setBusy(true);
    try {
      if (!audio.current) {
        const Context = window.AudioContext || window.webkitAudioContext;
        const ctx = new Context();
        audio.current = ctx;
        const gain = ctx.createGain();
        gain.gain.value = 0.045;
        gain.connect(ctx.destination);
        [146.83, 220, 261.63, 329.63].forEach((hz, index) => {
          const tone = ctx.createOscillator();
          const swell = ctx.createOscillator();
          const volume = ctx.createGain();
          const depth = ctx.createGain();
          tone.frequency.value = hz;
          tone.detune.value = index - 2;
          swell.frequency.value = 0.07 + index * 0.021;
          depth.gain.value = 0.22;
          volume.gain.value = 0.32;
          swell.connect(depth).connect(volume.gain);
          tone.connect(volume).connect(gain);
          tone.start(); swell.start();
        });
      }
      if (playing) await audio.current.suspend();
      else await audio.current.resume();
      setPlaying(audio.current.state === 'running');
    } catch { setFailed(true); setPlaying(false); }
    finally { setBusy(false); }
  }
  return <aside className={'player ' + (playing ? 'playing' : '')} aria-label="Ambient audio player">
    <div className="mini-disc" aria-hidden="true"/><div className="track"><small>SIDE A — 01</small><span>ripples & logic</span><small>{failed ? 'Audio unavailable' : 'lo-fi ambient'}</small></div>
    <div className="bars" aria-hidden="true">{[9,16,11,20,13].map((h,i)=><i key={i} style={{height:h,animationDelay:(-i*.19)+'s'}}/>)}</div>
    <button disabled={busy || failed} onClick={toggle} aria-label={playing ? 'Pause ambient track' : 'Play ambient track'} aria-pressed={playing}>{playing ? 'Ⅱ' : '▶'}</button>
  </aside>;
}
