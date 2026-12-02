import React, { useRef, useState } from 'react';
import { isTouch } from '../lib/motion.jsx';
import { EXPLORER } from '../content.js';
import { Reveal, useInView, useModal, Split } from '../lib/motion.jsx';

/* Architectural floor plans drawn as SVG (illustrative layouts) */
const PLANS = {
  '3': [
    ['Living & Dining', 0, 0, 52, 38], ['Kitchen', 52, 0, 20, 20], ['Utility', 52, 20, 20, 18], ['Master Suite', 72, 0, 28, 30],
    ['Bedroom 2', 72, 30, 28, 22], ['Bedroom 3', 0, 38, 30, 32], ['Study', 30, 38, 22, 16], ['Foyer', 30, 54, 22, 16], ['Bath', 72, 52, 14, 18], ['Bath', 86, 52, 14, 18]
  ],
  '4': [
    ['Grand Living', 0, 0, 46, 36], ['Dining', 46, 0, 22, 22], ['Kitchen', 46, 22, 22, 14], ['Master Suite', 68, 0, 32, 28], ['Dressing', 68, 28, 16, 12],
    ['Bath', 84, 28, 16, 12], ['Bedroom 2', 0, 36, 26, 34], ['Bedroom 3', 26, 36, 22, 20], ['Bedroom 4', 68, 40, 32, 30], ['Lounge', 48, 36, 20, 34], ['Foyer', 26, 56, 22, 14]
  ],
  ph: [
    ['Double-height Living', 0, 0, 50, 40], ['Bar & Dining', 50, 0, 22, 24], ['Chef’s Kitchen', 50, 24, 22, 16], ['Master Suite', 72, 0, 28, 34],
    ['Private Terrace & Pool', 0, 40, 50, 30], ['Media Room', 50, 40, 22, 18], ['Guest Suite', 72, 34, 28, 22], ['Powder', 50, 58, 22, 12], ['Bath', 72, 56, 28, 14]
  ]
};
function Plan({ type }) {
  const rooms = PLANS[type];
  return (
    <svg className="plan" viewBox="-4 -4 108 78" role="img" aria-label="Illustrative floor plan">
      <rect x="-2" y="-2" width="104" height="74" rx="1.5" className="outer" />
      {rooms.map(([n, x, y, w, h], i) => (
        <g key={i} className="room" style={{ animationDelay: `${i * 0.06}s` }}>
          <rect x={x} y={y} width={w} height={h} className={/Terrace|Pool/.test(n) ? 'terr' : ''} />
          <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="middle" style={{ fontSize: Math.max(2.5, Math.min(3.4, (w - 2.5) / (n.length * 0.58))) }}>{n}</text>
        </g>
      ))}
      <path d="M52 38 a6 6 0 0 1 6 -6" className="door" /><path d="M30 54 a5 5 0 0 0 5 5" className="door" />
    </svg>
  );
}

export default function Explorer() {
  const F = EXPLORER.floors;
  const [sel, setSel] = useState(1);
  const [hover, setHover] = useState(-1);
  const [tip, setTip] = useState({ x: 0, y: 0 });
  const frame = useRef(null);
  const [ref, inView] = useInView(0.1);
  const { open } = useModal();
  const f = F[sel];
  const touch = isTouch();
  const info = useRef(null);
  const pick = (i, jump) => {
    setSel(i);
    if (jump && touch && info.current) setTimeout(() => info.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };
  const move = (e) => { const r = frame.current.getBoundingClientRect(); setTip({ x: e.clientX - r.left, y: e.clientY - r.top }); };

  return (
    <section className="explore" id="explore" ref={ref}>
      <div className="wrap">
        <div className="exhead">
          <Reveal><div className="eyebrow">The Residence · Illustrative showcase</div></Reveal>
          <Split as="h2" text="Explore every floor" on={inView} className="t" />
          <Reveal as="p" className="lead" delay={0.2}>{touch ? 'Tap any floor of the tower to open its layout.' : 'Hover a floor to light it up, click to open its layout.'} A glimpse of the kind of homes we hand-pick for you — from corner 3 BHKs to sky penthouses.</Reveal>
        </div>
        <div className={`exgrid ${inView ? 'in' : ''}`}>
          <div className="exframe" style={{ aspectRatio: '1000 / 1080' }} ref={frame} onMouseMove={move} onMouseLeave={() => setHover(-1)} data-cursor="Explore">
            <img src={EXPLORER.image} alt="The Pivotal Assets showcase tower with stacked glass balconies and a rooftop infinity pool" loading="lazy" />
            <svg viewBox={EXPLORER.viewBox} preserveAspectRatio="none" className="hot">
              {F.map((fl, i) => (
                <polygon key={fl.level} points={fl.poly} className={`${i === sel ? 'sel' : ''} ${i === hover ? 'hov' : ''}`}
                  tabIndex={0} role="button" aria-label={`Levels ${fl.level} – ${fl.name}`}
                  onMouseEnter={() => { if (!touch) setHover(i); }} onClick={() => pick(i, true)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } }} />
              ))}
            </svg>
            {hover >= 0 && !touch && <div className="tip" style={{ left: tip.x, top: tip.y }}><b>Levels {F[hover].level}</b>{F[hover].name}</div>}
            <div className="exbadge">{touch ? 'Tap a floor' : 'Hover a floor'}</div>
          </div>

          <div className="expanel">
            <div className="levels" role="tablist" aria-label="Floors">
              {F.map((fl, i) => <button key={fl.level} role="tab" aria-selected={i === sel} onClick={() => pick(i)} onMouseEnter={() => { if (!touch) setHover(i); }} onMouseLeave={() => setHover(-1)} aria-label={`Levels ${fl.level}`}>{fl.level.split('–')[1]}</button>)}
            </div>
            <div className="exinfo" key={sel} ref={info}>
              <div className="lvl">Levels {f.level}</div>
              <h3>{f.name}</h3>
              <p className="ital">{f.area}</p>
              <Plan type={f.plan} />
              <ul className="feat">
                <li>Floor-to-ceiling glazing</li><li>{f.plan === 'ph' ? 'Private terrace & plunge pool' : 'Generous sit-out balconies'}</li><li>{f.plan === '3' ? 'Separate study / home office' : 'Expansive family lounge'}</li>
              </ul>
              <div className="exact"><button className="btn dark" onClick={() => open(`${f.name} – Levels ${f.level}`)}>Enquire about homes like this</button></div>
              <p className="note">Illustrative showcase. Layouts and visuals are representative, not a specific listing.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
