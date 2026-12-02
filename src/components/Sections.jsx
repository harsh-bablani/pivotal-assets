import React, { useEffect, useRef, useState } from 'react';
import { MARKETS, MARKETS_INTRO, SERVICES, WHY, TOOLS, TOOLS_INTRO, LIFESTYLE, TESTIMONIALS, CONTACT_INTRO, SETTINGS, loop, still } from '../content.js';
import { Reveal, Split, useInView, AutoVideo, useModal, useTicker, reduceMotion, clamp } from '../lib/motion.jsx';
import { Icon } from './Icons.jsx';
import { EnquiryForm, ContactList } from './Chrome.jsx';

const WORDS = ['Golf Course Extension', 'Dwarka Expressway', 'Sector 79', 'Golf Course Road', 'Cyberhub', 'DLF Pinnacle', 'New Gurgaon', 'Noida Extension', 'Sector 150', 'Faridabad', 'Ghaziabad'];
export function Marquee() {
  return <div className="marquee" aria-hidden="true"><div className="run">{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div></div>;
}

/* Section heading with masked word reveal */
export function Head({ kicker, title, center, light, caps, children }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref} className={`head ${center ? 'center' : ''} ${light ? 'light' : ''}`}>
      <div className={`eyebrow ${inView ? 'in' : ''}`}>{kicker}</div>
      <Split as="h2" text={title} on={inView} className={`t ${caps ? 'caps' : ''}`} />
      {children && <div className={`hsub ${inView ? 'in' : ''}`}>{children}</div>}
    </div>
  );
}

/* ---------------- WHY NCR map ---------------- */
const PINS = [[2, 'Delhi', 300, 165], [0, 'Gurgaon', 168, 330], [1, 'Noida', 420, 300], [3, 'Faridabad', 330, 420], [3, 'Ghaziabad', 460, 175]];
export function Markets() {
  const [i, setI] = useState(0);
  const m = MARKETS[i];
  return (
    <section className="band" id="markets">
      <div className="wrap">
        <Head kicker="Our playground" title="Why NCR?" center caps>
          <p className="lead">{MARKETS_INTRO.text}</p>
          <p className="ital" style={{ marginTop: 14 }}>{MARKETS_INTRO.title}</p>
        </Head>
        <div className="mapgrid">
          <Reveal className="map">
            <AutoVideo className="bg" src={loop('night')} poster={still('night')} />
            <svg viewBox="0 0 600 520" role="img" aria-label="Stylised map of Delhi NCR markets">
              <defs><radialGradient id="zone" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="rgba(220,192,138,.4)" /><stop offset="1" stopColor="rgba(220,192,138,0)" /></radialGradient></defs>
              <g fill="none" stroke="rgba(220,192,138,.5)" strokeWidth="1.6" strokeDasharray="2 8" strokeLinecap="round">
                <path d="M300 165 C 250 220, 210 270, 168 330" /><path d="M300 165 C 360 210, 400 250, 420 300" /><path d="M300 165 C 320 260, 330 340, 330 420" />
                <path d="M300 165 C 370 160, 420 165, 460 175" /><path d="M168 330 C 240 380, 290 410, 330 420" /><path d="M40 300 C 110 320, 140 330, 168 330" /><path d="M80 120 C 160 130, 240 150, 300 165" />
              </g>
              <path d="M352 -10 C 340 80, 372 140, 362 210 S 382 330, 372 400 S 392 480, 380 540" fill="none" stroke="rgba(140,185,210,.75)" strokeWidth="8" strokeLinecap="round" />
              {PINS.map((p, k) => {
                const on = p[0] === i;
                return (
                  <g key={p[1]} className={`pin ${on ? 'on' : ''}`} transform={`translate(${p[2]} ${p[3]})`} tabIndex={0} role="button" aria-pressed={on} aria-label={`${p[1]} – show market`}
                    onClick={() => setI(p[0])} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setI(p[0]); } }}>
                    <circle r="60" fill="url(#zone)" /><circle className="ring" r="16" style={{ animationDelay: `${k * 0.4}s` }} /><circle className="dot" r={on ? 10 : 7} />
                    <text y="-22" textAnchor="middle">{p[1]}</text>
                  </g>
                );
              })}
            </svg>
            <div className="note">Tap a location</div>
          </Reveal>
          <Reveal className="detail" delay={0.15}>
            <div className="tabs" role="tablist" aria-label="Markets">
              {MARKETS.map((x, k) => <button key={x.name} role="tab" aria-selected={k === i} onClick={() => setI(k)}>{x.name}</button>)}
            </div>
            <div className="swap" key={i}>
              <div className="city">{m.name}</div><div className="ital">{m.tag}</div>
              {m.text && <p>{m.text}</p>}
              {m.chips.length > 0 && <div className="chips">{m.chips.map((c) => <span key={c}>{c}</span>)}</div>}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Explore services ---------------- */
export function Services() {
  const [i, setI] = useState(0);
  const [more, setMore] = useState(false);
  const { open } = useModal();
  const s = SERVICES[i];
  return (
    <section className="band cream" id="services">
      <div className="wrap">
        <Head kicker="Our Services" title="Explore Services" center caps />
        <Reveal className="svctabs" role="tablist" aria-label="Services">
          {SERVICES.map((x, k) => <button key={x.short} role="tab" aria-selected={k === i} onClick={(e) => { setI(k); setMore(false); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion() ? 'auto' : 'smooth' }); }}>{x.short}</button>)}
        </Reveal>
        <Reveal className="svcframe" role="tabpanel">
          <div className="svcmedia" key={`m${i}`}>
            <span className="count">{String(i + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}</span>
            {s.video ? <AutoVideo src={loop(s.video)} poster={still(s.poster)} aria-label={s.short} /> : <img src={still(s.photo)} alt={s.short} />}
            <div className="wipe" />
          </div>
          <div className="svctext swap" key={`t${i}`}>
            <h3>{s.title}</h3><p className={`clamp ${more ? 'open' : ''}`}>{s.text}</p>
            <button className="more" onClick={() => setMore(!more)} aria-expanded={more}>{more ? 'Read less' : 'Read more'}</button>
            <button className="btn dark" onClick={() => open(s.title)}>Enquire now</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- full-bleed video band ---------------- */
export function Bleed({ video, poster, kicker, title, text, children, short }) {
  const ref = useRef(null), vid = useRef(null);
  const [inRef, inView] = useInView(0.3);
  useTicker(() => {
    const el = ref.current; if (!el || reduceMotion()) return;
    const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
    const k = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    if (vid.current) vid.current.style.transform = `translate3d(0,${(k - 0.5) * -14}%,0) scale(${1.15 - k * 0.1})`;
  });
  return (
    <section className={`bleed ${short ? 'short' : ''}`} ref={ref}>
      <div className="bvid" ref={vid}><AutoVideo src={loop(video)} poster={still(poster || video)} /></div>
      <div className="in" ref={inRef}>
        <div className={`eyebrow ${inView ? 'in' : ''}`}>{kicker}</div>
        <Split as="h2" text={title} on={inView} className="t" />
        {text && <p className={`hsub ${inView ? 'in' : ''}`}>{text}</p>}
        {children}
      </div>
    </section>
  );
}

/* ---------------- Why choose us ---------------- */
export function Why() {
  return (
    <section className="band why" id="why">
      <div className="wrap split2">
        <div className="sticky">
          <Head kicker="Why Choose Us" title="A real estate ally who keeps up with you">
            {WHY.paras.map((p, k) => <p className="lead" key={k} style={{ marginTop: k ? 14 : 0 }}>{p}</p>)}
          </Head>
          <Reveal className="vframe"><AutoVideo src={loop('penthouse')} poster={still('living')} /></Reveal>
        </div>
        <div className="points">
          {WHY.points.map(([ic, t, d], k) => (
            <Reveal className="point" key={t} delay={k * 0.04}><Icon name={ic} /><div><h3>{t}</h3><p>{d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Tools ---------------- */
export function Tools() {
  return (
    <section className="band tools" id="tools">
      <div className="wrap">
        <Head kicker="Our toolkit" title={TOOLS_INTRO.title} light><p className="lead">{TOOLS_INTRO.text}</p></Head>
        <div className="tgrid">
          {TOOLS.map(([n, a, b, c], k) => (
            <Reveal className="tool" key={n} delay={(k % 3) * 0.08}><span className="no">{String(k + 1).padStart(2, '0')}</span><h3>{n}</h3><p className="l1">{a}</p><p className="l2">{b}</p><p className="l3">{c}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Lifestyle reel ---------------- */
export function Lifestyle() {
  const track = useRef(null);
  const go = (d) => track.current.scrollBy({ left: d * Math.min(460, track.current.clientWidth * 0.8), behavior: reduceMotion() ? 'auto' : 'smooth' });
  return (
    <section className="band life" aria-label="Lifestyle">
      <div className="wrap"><Head kicker="Lifestyle" title="Spaces that echo your story" center><p className="lead">A place should fit your world, not the other way around — quiet luxury, seclusion, ease, or something timeless.</p></Head></div>
      <div className="gallery" ref={track}>
        {LIFESTYLE.map((g) => (
          <figure key={g.label} data-cursor="View"><AutoVideo src={loop(g.video)} poster={still(g.poster)} /><figcaption>{g.label}</figcaption></figure>
        ))}
      </div>
      <div className="gnav"><button className="round" onClick={() => go(-1)} aria-label="Scroll left">←</button><button className="round" onClick={() => go(1)} aria-label="Scroll right">→</button></div>
    </section>
  );
}

/* ---------------- Stats (only with real numbers) ---------------- */
export function Stats() {
  const items = SETTINGS.stats;
  if (!items.some((s) => s.value != null && s.value !== '')) return null;
  return (
    <section className="band cream">
      <div className="wrap"><Head kicker="Performance Insights" title="Real-Time Data. Smarter Decisions. Better Returns." center />
        <div className="srow">{items.map((s) => <div key={s.label}><b>{s.value ?? '—'}+</b><span>{s.label}</span></div>)}</div></div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
export function Testimonials({ limit }) {
  const list = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  const track = useRef(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = track.current;
    const on = () => setI(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);
  const go = (k) => { const el = track.current, n = (k + list.length) % list.length; el.scrollTo({ left: n * el.clientWidth, behavior: reduceMotion() ? 'auto' : 'smooth' }); };
  return (
    <section className="band cream voices" id="voices">
      <div className="wrap">
        <Head kicker="Client stories" title="In their words" center />
        <div className="qtrack" ref={track} tabIndex={0} aria-label="Testimonials" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }}>
          {list.map(([n, r, q]) => <figure className="q" key={n}><blockquote>{q}</blockquote><figcaption><b>{n}</b><small>{r}</small></figcaption></figure>)}
        </div>
        <div className="qnav">
          <button className="round" onClick={() => go(i - 1)} aria-label="Previous testimonial">←</button>
          <div className="dots">{list.map(([n], k) => <button key={n} aria-label={`Show testimonial from ${n}`} aria-current={k === i} onClick={() => go(k)} />)}</div>
          <button className="round" onClick={() => go(i + 1)} aria-label="Next testimonial">→</button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  return (
    <section className="band" id="contact">
      <div className="wrap">
        <Head kicker="Contact Us" title={CONTACT_INTRO.title}><p className="lead">{CONTACT_INTRO.text}</p></Head>
        <div className="cgrid">
          <Reveal><ContactList /></Reveal>
          <Reveal delay={0.12}><EnquiryForm /></Reveal>
        </div>
      </div>
    </section>
  );
}
