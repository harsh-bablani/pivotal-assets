import React, { useEffect, useRef } from 'react';
import { WHY, SETTINGS, MARKETS, loop, still } from '../content.js';
import { Split, Reveal, AutoVideo, useTicker, useModal, Link, clamp, reduceMotion, useInView } from '../lib/motion.jsx';
import { Head, Bleed, Testimonials } from '../components/Sections.jsx';

const WHO = [
  ['Entrepreneurs', 'A standout office that vibes with your brand.', 'night', 'nightclose'],
  ['Tech innovators', 'Fast-growing pockets of a financial and tech powerhouse.', 'rise', 'frame'],
  ['Creative minds', 'Design vibes, flow, and real growth potential.', 'penthouse', 'living2'],
  ['Driven professionals', 'That first penthouse with killer views.', 'balcony', 'balcony'],
  ['Investors', 'A property primed for solid returns.', 'rooftop', 'golden'],
  ['NRI buyers', 'Virtual tours, thorough checks, and deal closure—done openly.', 'night', 'night']
];
const VALUES = [
  ['Clarity', 'Guidance tuned to your aims, focused on payoffs — not generic market talk.'],
  ['Class', 'We dig deeper than blueprints: design vibes, flow, and real growth potential.'],
  ['Privacy', 'Confidential, clear, and hassle-free — from initial chats to final paperwork.'],
  ['Speed', 'Our crew tackles the admin, haggling, checks, and legals.'],
  ['Insight', 'Gurgaon natives who spot rising trends early.']
];

function Timeline() {
  const ref = useRef(null), fill = useRef(null), items = useRef([]);
  useTicker(() => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), vh = window.innerHeight;
    if (r.bottom < -200 || r.top > vh + 200) return;
    fill.current.style.transform = `scaleY(${clamp((vh * 0.6 - r.top) / r.height)})`;
    items.current.forEach((it) => it && it.classList.toggle('lit', it.getBoundingClientRect().top < vh * 0.6));
  });
  return (
    <div className="timeline" ref={ref}>
      <span className="fill" ref={fill} />
      {WHY.points.map(([, t, d], k) => <div className="tl" key={t} ref={(n) => { items.current[k] = n; }}><h3>{t}</h3><p>{d}</p></div>)}
    </div>
  );
}

export default function About() {
  const { open } = useModal();
  const vid = useRef(null);
  const [heroRef, heroIn] = useInView(0.1);
  useEffect(() => { document.title = 'About Us – Pivotal Assets | Gurgaon Real Estate'; }, []);
  useTicker(() => { if (reduceMotion() || !vid.current) return; const y = window.scrollY; if (y < window.innerHeight * 1.2) vid.current.style.transform = `translate3d(0,${y * 0.3}px,0) scale(${1.05 + y * 0.0002})`; });
  const { founder, team, milestones } = SETTINGS;
  return (
    <main>
      <section className="phero" data-hero ref={heroRef}>
        <div className="pvid" ref={vid}><AutoVideo src={loop('rooftop')} poster={still('rooftop')} /></div>
        <div className="in">
          <div className={`eyebrow ${heroIn ? 'in' : ''}`}>Pivotal Assets</div>
          <Split as="h1" text="About Us" on={heroIn} delay={0.4} step={0.12} className="t" />
          <p className={`hsub ${heroIn ? 'in' : ''}`}>Welcome to Pivotal Assets – Where Gurgaon Grows with You</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap story">
          <Head kicker="Our story" title="More than walls and floors" />
          <Reveal className="cols">
            <p>In the bustling core of India’s hottest real estate scene, Pivotal Assets goes beyond simple property dealings. We’re the ones shaping growth for a fresh wave of go-getters.</p>
            <p>Our focus is on those building wealth from scratch—entrepreneurs, tech innovators, creative minds, and driven professionals who see real estate as more than walls and floors. It’s about crafting a future. Drawing from our strong ties in Gurgaon’s upscale and high-return areas, we guide you to handpicked opportunities that fit your drive, style, and big-picture goals.</p>
            <p>{WHY.paras[0]}</p>
          </Reveal>
        </div>
        <Reveal as="blockquote" className="pull">{WHY.lead}</Reveal>
      </section>

      <Bleed video="night" short kicker="Gurugram · Millennium City" title="Living and breathing this city"
        text="We feel its rhythm—from Golf Course Road and its extensions to emerging New Gurgaon spots, from Cyberhub buzz to DLF Pinnacle prestige. We spot rising trends early." />

      <section className="band cream">
        <div className="wrap">
          <Head kicker="Who we work for" title="A fresh wave of go-getters" center><p className="lead">{WHY.paras[1].split('. Think')[0]}.</p></Head>
          <div className="cards">
            {WHO.map(([t, d, v, ps], k) => (
              <Reveal as="article" className="cardp" key={t} delay={(k % 3) * 0.08} data-cursor="View">
                <AutoVideo src={loop(v)} poster={still(ps)} /><div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap"><Head kicker="Our approach" title="How we work" center /><Timeline /></div>
      </section>

      <section className="band tools">
        <div className="wrap">
          <Head kicker="Our values" title="Pivotal Assets: Where Clarity Meets Class." light><p className="lead">Building an empire means every real estate choice counts. We supply the resources, wisdom, and honesty to keep those moves sharp, fruitful, and set for tomorrow.</p></Head>
          <div className="values">{VALUES.map(([b, p], k) => <Reveal key={b} delay={k * 0.06}><b>{b}</b><p>{p}</p></Reveal>)}</div>
        </div>
      </section>

      {founder && founder.name && (
        <section className="band"><div className="wrap split2">
          {founder.photo && <div className="vframe"><img src={founder.photo} alt={founder.name} /></div>}
          <div><div className="eyebrow in">Founder</div><h2>{founder.name}</h2><p className="ital">{founder.role}</p>{founder.message && <p className="lead" style={{ marginTop: 20 }}>{founder.message}</p>}</div>
        </div></section>
      )}
      {team.length > 0 && (
        <section className="band cream"><div className="wrap"><Head kicker="Our team" title="The people behind Pivotal Assets" />
          <div className="team">{team.map((m) => <figure key={m.name}>{m.photo && <img src={m.photo} alt={m.name} />}<b>{m.name}</b><small>{m.role}</small></figure>)}</div></div></section>
      )}
      {milestones.length > 0 && (
        <section className="band"><div className="wrap"><Head kicker="Milestones" title="Our journey" />
          <div className="miles">{milestones.map((m) => <div key={m.year + m.text}><b>{m.year}</b><p>{m.text}</p></div>)}</div></div></section>
      )}

      <section className="band cream">
        <div className="wrap"><Head kicker="Where we work" title="Across Delhi NCR" center />
          <div className="markets5">{MARKETS.map((m, k) => <Reveal key={m.name} delay={k * 0.06}><Link to="/#markets"><b>{m.name}</b><span>{m.tag}</span></Link></Reveal>)}</div>
        </div>
      </section>

      <Testimonials limit={3} />

      <Bleed video="penthouse" poster="living" kicker="Let’s talk" title="Stress-Free Property Ownership Starts Here" text="Have a question or need more information about our services or listings? Our team will get back to you as soon as possible.">
        <div className="row center-row"><button className="btn" onClick={() => open()}>Get In Touch</button><a className="btn line" href={`tel:${SETTINGS.phones[0].tel}`}>Call {SETTINGS.phones[0].label}</a></div>
      </Bleed>
    </main>
  );
}
