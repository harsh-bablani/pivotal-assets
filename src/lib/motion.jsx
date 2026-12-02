import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const saveData = () => typeof navigator !== 'undefined' && !!(navigator.connection && navigator.connection.saveData);
export const isTouch = () => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

/* One shared requestAnimationFrame loop for every animated component */
const subs = new Set();
let running = false;
function loop(t) { subs.forEach((fn) => fn(t)); if (subs.size) requestAnimationFrame(loop); else running = false; }
export function useTicker(fn, deps = []) {
  const ref = useRef(fn); ref.current = fn;
  useEffect(() => {
    const f = (t) => ref.current(t);
    subs.add(f);
    if (!running) { running = true; requestAnimationFrame(loop); }
    return () => { subs.delete(f); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

/* Scroll progress (0..1) of a tall section while it's pinned, smoothed for a buttery feel */
export function sectionProgress(el) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, el.offsetHeight - window.innerHeight));
}

/* Fires once when the element scrolls into view */
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* After-Effects style masked word reveal. Parent toggles `on`. */
export function Split({ text, as: Tag = 'span', className = '', on, delay = 0, step = 0.045 }) {
  const words = String(text).split(' ');
  return (
    <Tag className={`split ${on ? 'on' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="w" aria-hidden="true"><span style={{ transitionDelay: `${on ? delay + i * step : 0}s` }}>{w}</span></span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/* Reveal-on-scroll wrapper */
export function Reveal({ as: Tag = 'div', className = '', children, delay = 0, ...rest }) {
  const [ref, inView] = useInView(0.12);
  return <Tag ref={ref} className={`rv ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}s` }} {...rest}>{children}</Tag>;
}

/* Muted background video that only plays while visible (saves data and battery) */
export function AutoVideo({ src, poster, className = '', play = true, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current; if (!v) return undefined;
    let visible = false;
    const sync = () => { if (visible && play && !saveData()) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(v); sync();
    return () => io.disconnect();
  }, [play, src]);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" {...rest} />;
}

/* Tiny router (Home + About) using the History API */
const RouterCtx = createContext({ path: '/', go: () => {} });
export function Router({ children }) {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/+$/, '') || '/');
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname.replace(/\/+$/, '') || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const go = (to) => {
    const [p, hash] = to.split('#');
    const target = p || '/';
    if (target !== path) { window.history.pushState({}, '', to); setPath(target); window.scrollTo(0, 0); }
    if (hash) setTimeout(() => { const el = document.getElementById(hash); if (el) el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' }); }, target !== path ? 450 : 0);
  };
  return <RouterCtx.Provider value={{ path, go }}>{children}</RouterCtx.Provider>;
}
export const useRouter = () => useContext(RouterCtx);
export function Link({ to, children, onClick, ...rest }) {
  const { go } = useRouter();
  return (
    <a href={to} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault(); if (onClick) onClick(e); go(to);
    }} {...rest}>{children}</a>
  );
}

/* Modal context (enquiry form) */
export const ModalCtx = createContext({ open: () => {} });
export const useModal = () => useContext(ModalCtx);
