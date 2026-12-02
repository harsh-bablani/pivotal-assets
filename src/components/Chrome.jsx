import React, { useEffect, useRef, useState } from 'react';
import { Link, useRouter, useModal, useTicker, isTouch, reduceMotion, lerp } from '../lib/motion.jsx';
import { SETTINGS, MARKETS } from '../content.js';
import { Icon, Social, WhatsApp } from './Icons.jsx';

/* ---------- intro loader: gold ring draws, logo reveals, curtain lifts ---------- */
export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let raf, start = performance.now();
    const dur = reduceMotion() ? 300 : 2200;
    const tick = (t) => { const k = Math.min(1, (t - start) / dur); setPct(Math.round((1 - Math.pow(1 - k, 2)) * 100)); if (k < 1) raf = requestAnimationFrame(tick); else setTimeout(() => setDone(true), 250); };
    raf = requestAnimationFrame(tick);
    document.documentElement.classList.add('locked');
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => { if (done) { document.documentElement.classList.remove('locked'); document.body.classList.add('ready'); } }, [done]);
  return (
    <div className={`loader ${done ? 'gone' : ''}`} aria-hidden={done}>
      <div className="curtain top" /><div className="curtain bot" />
      <div className="lcore">
        <div className="lmark"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" /></svg><img src="/emblem.png" alt="" /></div>
        <div className="lname">{'PIVOTAL ASSETS'.split('').map((c, i) => <span key={i} style={{ animationDelay: `${0.5 + i * 0.05}s` }}>{c === ' ' ? ' ' : c}</span>)}</div>
        <div className="lpct">{String(pct).padStart(3, '0')}</div>
      </div>
    </div>
  );
}

/* ---------- custom cursor (desktop) ---------- */
export function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const [enabled] = useState(() => !isTouch() && !reduceMotion());
  useEffect(() => {
    if (!enabled) return undefined;
    document.body.classList.add('has-cursor');
    const move = (e) => { pos.current.x = e.clientX; pos.current.y = e.clientY; };
    const over = (e) => {
      const t = e.target.closest('a,button,[data-cursor],input,textarea,polygon');
      ring.current.classList.toggle('hover', !!t);
      const txt = t && t.closest('[data-cursor]') ? t.closest('[data-cursor]').dataset.cursor : '';
      label.current.textContent = txt; ring.current.classList.toggle('label', !!txt);
    };
    window.addEventListener('mousemove', move); window.addEventListener('mouseover', over);
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over); document.body.classList.remove('has-cursor'); };
  }, [enabled]);
  useTicker(() => {
    if (!enabled || !dot.current) return;
    const p = pos.current; p.rx = lerp(p.rx, p.x, 0.16); p.ry = lerp(p.ry, p.y, 0.16);
    dot.current.style.transform = `translate3d(${p.x}px,${p.y}px,0)`;
    ring.current.style.transform = `translate3d(${p.rx}px,${p.ry}px,0)`;
  });
  if (!enabled) return null;
  return <><div className="cur-dot" ref={dot} /><div className="cur-ring" ref={ring}><span ref={label} /></div></>;
}

/* ---------- header ---------- */
export function Header() {
  const { path } = useRouter();
  const { open } = useModal();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => {
      const hero = document.querySelector('[data-hero]');
      const inHero = !!hero && hero.getBoundingClientRect().bottom > 90;
      setSolid(!inHero);
      document.body.classList.toggle('in-hero', inHero);
    };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path]);
  useEffect(() => { document.body.classList.toggle('menu-open', menu); }, [menu]);
  const close = () => setMenu(false);
  const links = [['/', 'Home'], ['/about', 'About Us'], ['/#markets', 'Markets'], ['/#explore', 'Residences'], ['/#services', 'Services'], ['/#contact', 'Contact']];
  return (
    <header className={`hdr ${solid ? 'solid' : ''}`}>
      <Link to="/" className="logo" aria-label="Pivotal Assets home" onClick={close}><img src="/logo.png" alt="Pivotal Assets" width="170" height="90" /></Link>
      <nav aria-label="Main">
        {links.map(([to, l], i) => (
          <Link key={to} to={to} onClick={close} className={(to === path) ? 'active' : ''} style={{ transitionDelay: menu ? `${0.1 + i * 0.05}s` : '0s' }}>{l}</Link>
        ))}
        <button className="btn mob" onClick={() => { close(); open(); }}>Get In Touch</button>
      </nav>
      <a className="phone" href={`tel:${SETTINGS.phones[0].tel}`}>{SETTINGS.phones[0].label}</a>
      <button className="btn top" onClick={() => open()}>Get In Touch</button>
      <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}><span /><span /><span /></button>
    </header>
  );
}

/* ---------- enquiry form ---------- */
async function send(d) {
  if (!SETTINGS.formEmail) return;
  const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SETTINGS.formEmail)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: 'New enquiry – Pivotal Assets website', name: d.name, phone: d.phone, email: d.email || '-', message: d.message || '-', interest: d.interest || '-', _template: 'table' })
  });
  if (!r.ok) throw new Error('failed');
}
export function EnquiryForm({ modal, onClose, interest }) {
  const [d, setD] = useState({ name: '', phone: '', email: '', message: '' });
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle');
  const [who, setWho] = useState('');
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const x = {};
    if (!d.name.trim()) x.name = 'Please enter your name';
    if (!/^[+\d][\d\s-]{8,15}$/.test(d.phone.trim())) x.phone = 'Please enter a valid phone number';
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) x.email = 'Please check your email';
    setErr(x); if (Object.keys(x).length) return;
    setState('sending');
    try { await send({ ...d, interest }); setWho(d.name.trim().split(' ')[0]); setD({ name: '', phone: '', email: '', message: '' }); setState('sent'); }
    catch { setState('error'); }
  };
  const F = (k, label, props = {}, req) => (
    <div className="f"><label htmlFor={`${modal ? 'm' : 'c'}-${k}`}>{label} {req && <em>*</em>}</label>
      <input id={`${modal ? 'm' : 'c'}-${k}`} value={d[k]} onChange={set(k)} aria-invalid={!!err[k]} {...props} /><div className="err">{err[k]}</div></div>
  );
  return (
    <form className="enq" noValidate onSubmit={submit}>
      {modal && <><button type="button" className="x" aria-label="Close" onClick={onClose}>×</button><h3>Get In Touch</h3><p className="sub">{interest ? `About: ${interest}` : 'Share your details and our team will get back to you as soon as possible.'}</p></>}
      {F('name', 'Name', { autoComplete: 'name' }, true)}
      <div className="two">{F('phone', 'Phone Number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' }, true)}{F('email', 'Email Address', { type: 'email', autoComplete: 'email' })}</div>
      <div className="f"><label htmlFor={`${modal ? 'm' : 'c'}-msg`}>Message</label><textarea id={`${modal ? 'm' : 'c'}-msg`} rows={modal ? 3 : 4} value={d.message} onChange={set('message')} placeholder="Looking to buy, rent, sell or invest? Tell us a little." /></div>
      <button className="btn dark" type="submit" disabled={state === 'sending'} style={{ width: '100%' }}>{state === 'sending' ? 'Sending…' : 'Submit enquiry'}</button>
      {state === 'sent' && <div className="ok" role="status">Thank you, {who}. Our team will get back to you shortly.</div>}
      {state === 'error' && <div className="ok bad" role="alert">Sorry, that didn’t go through. Please call or WhatsApp us on {SETTINGS.phones[0].label}.</div>}
    </form>
  );
}
export function Modal({ state, onClose }) {
  useEffect(() => {
    if (!state.open) return undefined;
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    setTimeout(() => { const i = document.querySelector('.modal input'); if (i) i.focus(); }, 80);
    return () => document.removeEventListener('keydown', k);
  }, [state.open, onClose]);
  if (!state.open) return null;
  return <div className="modal" role="dialog" aria-modal="true" aria-label="Enquiry form" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}><EnquiryForm modal onClose={onClose} interest={state.interest} /></div>;
}

/* ---------- footer ---------- */
export function Footer() {
  const s = SETTINGS.social;
  const soc = Object.keys(s).filter((k) => s[k]);
  return (
    <footer>
      <div className="wrap">
        <div className="fbig">Let’s find the <em>space that echoes your story.</em></div>
        <div className="fgrid">
          <div><Link to="/" className="flogo"><img src="/logo.png" alt="Pivotal Assets" /></Link>
            {soc.length > 0 && <div className="soc">{soc.map((k) => <a key={k} href={s[k]} target="_blank" rel="noopener noreferrer" aria-label={k}><Social name={k} /></a>)}</div>}</div>
          <div><h4>Explore</h4><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/#explore">Residences</Link><Link to="/#services">Our Services</Link><Link to="/#contact">Contact Us</Link></div>
          <div><h4>Markets</h4>{MARKETS.map((m) => <Link key={m.name} to="/#markets">{m.name}</Link>)}</div>
          <div><h4>Reach us</h4><p>{SETTINGS.address}</p>{SETTINGS.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}<a href={`mailto:${SETTINGS.email}`}>{SETTINGS.email}</a></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} Pivotal Assets. All rights reserved.</span><span>All visuals are AI-generated and illustrative.</span></div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return <a className="wa" href={`https://wa.me/${SETTINGS.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsApp /></a>;
}

export function ContactList() {
  const p = SETTINGS.phones;
  return (
    <div className="info">
      <div><Icon name="pin" /><span><b>Address</b>{SETTINGS.address}</span></div>
      <a href={`tel:${p[0].tel}`}><Icon name="phone" /><span><b>Call us</b>{p.map((x) => x.label).join(' · ')}</span></a>
      <a href={`mailto:${SETTINGS.email}`}><Icon name="mail" /><span><b>Mail us</b>{SETTINGS.email}</span></a>
      <a href={`https://wa.me/${SETTINGS.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" /><span><b>WhatsApp</b>Chat with us on {p[0].label}</span></a>
    </div>
  );
}
