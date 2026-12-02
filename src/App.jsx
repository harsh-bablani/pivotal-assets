import React, { useCallback, useEffect, useState } from 'react';
import { Router, useRouter, ModalCtx } from './lib/motion.jsx';
import { Loader, Cursor, Header, Footer, Modal, WhatsAppButton } from './components/Chrome.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';

function Pages() {
  const { path } = useRouter();
  const [shown, setShown] = useState(path);
  const [fading, setFading] = useState(false);
  // cinematic page transition: gold wipe, swap page, reveal
  useEffect(() => {
    if (path === shown) return undefined;
    setFading(true);
    const t = setTimeout(() => { setShown(path); window.scrollTo(0, 0); setTimeout(() => setFading(false), 60); }, 420);
    return () => clearTimeout(t);
  }, [path, shown]);
  return (
    <>
      <div className={`pagewipe ${fading ? 'on' : ''}`} aria-hidden="true"><img src="/emblem.png" alt="" /></div>
      {shown === '/about' ? <About key="about" /> : <Home key="home" />}
    </>
  );
}

export default function App() {
  const [modal, setModal] = useState({ open: false, interest: '' });
  const open = useCallback((interest) => setModal({ open: true, interest: typeof interest === 'string' ? interest : '' }), []);
  const close = useCallback(() => setModal({ open: false, interest: '' }), []);
  return (
    <Router>
      <ModalCtx.Provider value={{ open }}>
        <Loader />
        <Cursor />
        <Header />
        <Pages />
        <Footer />
        <WhatsAppButton />
        <Modal state={modal} onClose={close} />
      </ModalCtx.Provider>
    </Router>
  );
}
