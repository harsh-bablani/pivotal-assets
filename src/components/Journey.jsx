import React, { useEffect, useRef, useState } from 'react';
import { JOURNEY } from '../content.js';
import { Split, useTicker, sectionProgress, clamp, reduceMotion, useModal, Link } from '../lib/motion.jsx';

const N = JOURNEY.frames;

/* Scroll-controlled cinematic: the AI footage is played frame by frame as you scroll,
   with a soft blend between neighbouring frames for buttery motion. */
export default function Journey() {
  const sec = useRef(null);
  const cvs = useRef(null);
  const bar = useRef(null);
  const lvl = useRef(null);
  const cue = useRef(null);
  const imgs = useRef([]);
  const sm = useRef(0);
  const drawn = useRef({ f: -1, w: 0, h: 0 });
  const activeRef = useRef(-1);
  const chapRef = useRef('');
  const [active, setActive] = useState(-1);
  const [chap, setChap] = useState(JOURNEY.chapters[0][1]);
  const [ready, setReady] = useState(false);
  const [portrait] = useState(() => window.innerWidth / window.innerHeight < 0.9);
  const { open } = useModal();
  const reduce = reduceMotion();

  /* progressive preload: first frame, then every 8th, 4th, 2nd, then the rest */
  useEffect(() => {
    const src = portrait ? JOURNEY.mobile : JOURNEY.desktop;
    const order = [];
    const seen = new Set();
    [16, 8, 4, 2, 1].forEach((step) => { for (let i = 0; i < N; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); } });
    let cancelled = false, k = 0, inflight = 0;
    const next = () => {
      while (!cancelled && inflight < 6 && k < order.length) {
        const i = order[k++]; inflight++;
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => { inflight--; imgs.current[i] = im; if (i === 0) setReady(true); drawn.current.f = -1; next(); };
        im.onerror = () => { inflight--; next(); };
        im.src = src(i + 1);
      }
    };
    next();
    return () => { cancelled = true; };
  }, [portrait]);

  const nearest = (i) => {
    for (let d = 0; d < N; d++) {
      if (imgs.current[i - d]) return i - d;
      if (imgs.current[i + d]) return i + d;
    }
    return -1;
  };
  const cover = (ctx, im, W, H, alpha) => {
    const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.globalAlpha = alpha;
    ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  };

  useTicker(() => {
    const el = sec.current, c = cvs.current; if (!el || !c) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const target = sectionProgress(el);
    sm.current += reduce ? target - sm.current : (target - sm.current) * 0.1;
    if (Math.abs(target - sm.current) < 0.00002) sm.current = target;
    const p = sm.current;

    // canvas size
    const dpr = Math.min(window.devicePixelRatio || 1, portrait ? 2 : 1.5);
    const W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; drawn.current.f = -1; }

    // frame (with blend between neighbours)
    const f = p * (N - 1);
    const key = Math.round(f * 8) / 8;
    if (key !== drawn.current.f) {
      const ctx = c.getContext('2d');
      const a = nearest(Math.floor(f));
      if (a >= 0) {
        ctx.globalCompositeOperation = 'source-over';
        cover(ctx, imgs.current[a], W, H, 1);
        const b = Math.min(N - 1, Math.floor(f) + 1), t = f - Math.floor(f);
        if (!reduce && t > 0.05 && imgs.current[b] && b !== a) cover(ctx, imgs.current[b], W, H, t);
        ctx.globalAlpha = 1;
        drawn.current.f = key;
      }
    }

    // story beats
    let a = -1;
    JOURNEY.beats.forEach((bt, i) => { if (p >= bt.from && p <= bt.to) a = i; });
    if (a !== activeRef.current) { activeRef.current = a; setActive(a); }
    let ch = JOURNEY.chapters[0][1];
    JOURNEY.chapters.forEach(([at, label]) => { if (p >= at) ch = label; });
    if (ch !== chapRef.current) { chapRef.current = ch; setChap(ch); }
    if (cue.current) cue.current.classList.toggle('hide', p > 0.015);
    if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
    if (lvl.current) {
      const k = clamp(p / JOURNEY.buildEnd);
      lvl.current.textContent = String(Math.round(k * 40)).padStart(2, '0');
      lvl.current.parentNode.style.opacity = p < JOURNEY.buildEnd + 0.03 ? 1 : 0;
    }
  });

  return (
    <section className="cine journey" data-hero ref={sec} style={{ height: portrait ? '880vh' : '1000vh' }} aria-label="Pivotal Assets – the residence, from groundbreaking to the penthouse">
      <div id="aboutus" style={{ position: 'absolute', top: '78%' }} />
      <div className="pin">
        <canvas ref={cvs} className="seq" aria-hidden="true" />
        {!ready && <img className="seq-poster" src="/media/stills/site.jpg" alt="" />}
        <div className="leak" aria-hidden="true" />
        <div className="vig" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />

        {JOURNEY.beats.map((b, i) => {
          const on = active === i;
          const Title = i === 0 ? 'h1' : 'h2';
          return (
            <div key={i} className={`cap ${b.align === 'right' ? 'right' : ''} ${b.about ? 'glass' : ''} ${on ? 'on' : ''}`} aria-hidden={!on}>
              <div className="eyebrow">{b.kicker}</div>
              <Split as={Title} text={b.title} on={on} delay={0.1} step={b.about ? 0.025 : 0.05} className="t" />
              {b.text && <p className="lede" style={{ transitionDelay: on ? '.55s' : '0s' }}>{b.text}</p>}
              {b.paras && b.paras.map((t, k) => <p className="lede" key={k} style={{ transitionDelay: on ? `${0.5 + k * 0.12}s` : '0s' }}>{t}</p>)}
              {b.cta && <div className="row" style={{ transitionDelay: on ? '.7s' : '0s' }}><button className="btn" onClick={() => open()} tabIndex={on ? 0 : -1}>Get In Touch</button><Link className="btn line" to="/#explore" tabIndex={on ? 0 : -1}>Explore Residences</Link></div>}
              {b.about && <div className="row" style={{ transitionDelay: on ? '.75s' : '0s' }}><Link className="btn dark" to="/about" tabIndex={on ? 0 : -1}>Our story</Link><button className="btn ghostd" onClick={() => open()} tabIndex={on ? 0 : -1}>Get In Touch</button></div>}
            </div>
          );
        })}

        <div className="hud">
          <div className="loc" key={chap}><i />{chap}</div>
          <div className="count lvlc"><span>Level</span><b ref={lvl}>00</b><span>/ 40</span></div>
          <div className="pbar"><i ref={bar} /></div>
          <div className="cue" ref={cue}><span>Scroll to build</span><i /></div>
        </div>
      </div>
    </section>
  );
}
