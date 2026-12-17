'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, LogOut, Menu, UtensilsCrossed, UserRound, X } from 'lucide-react';
import { authClient } from '@/lib/auth';
import { clearAuthToken } from '@/lib/api';

const links = [
  { href: '/', label: 'Home' },
  { href: '/packages', label: 'Catering services' },
  { href: '/about', label: 'About us' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const path = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const isHome = path === '/';

  useEffect(() => {
    let alive = true;
    authClient.getSession().then((r: any) => { if (alive) setUser(r?.data?.user || r?.user || null); }).catch(() => {});
    return () => { alive = false; };
  }, [path]);
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      if (reduce) setHidden(false);
      else if (y < 100) setHidden(false);
      else if (y - lastY.current > 5) setHidden(true);
      else if (lastY.current - y > 5) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduce]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = previous; };
  }, [open]);

  async function logout() {
    try { await authClient.signOut(); } catch {}
    clearAuthToken(); setUser(null); setDrop(false); router.push('/');
  }
  const dash = user ? `/dashboard/${user.role === 'admin' ? 'admin' : user.role === 'manager' ? 'manager' : 'customer'}` : '';
  const navLinks = (mobile = false) => links.map((item, i) => {
    const active = item.href === '/' ? path === '/' : path === item.href || path.startsWith(`${item.href}/`);
    return <motion.div key={item.href} className="nav-link-wrap" initial={mobile && !reduce ? { opacity: 0, y: 10 } : false} animate={{ opacity: 1, y: 0 }} transition={{ delay: mobile && !reduce ? i * .055 : 0 }}>
      <Link href={item.href} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined} onClick={() => mobile && setOpen(false)}>
        {item.label}{active && !mobile && <motion.i layoutId="nav-active-line" className="nav-active-line" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
      </Link>
    </motion.div>;
  });

  return <header className={`site-nav-shell${isHome ? ' is-home' : ''}${scrolled ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}${open ? ' is-menu-open' : ''}`}>
    <div className="container site-nav-inner">
      <Link href="/" className="site-brand" aria-label="CaterPro home"><span className="site-brand-mark"><UtensilsCrossed size={18}/></span><span><b>CaterPro</b><small>EVENTS, BEAUTIFULLY SERVED</small></span></Link>
      <nav className="site-nav-links" aria-label="Main navigation">{navLinks()}</nav>
      <div className="site-nav-actions">{user ? <div className="account-menu"><button onClick={() => setDrop(!drop)} className="account-trigger" aria-expanded={drop}><span className="account-avatar"><UserRound size={15}/></span><span>{user.name || 'My account'}</span><ChevronDown size={14}/></button>{drop && <div className="account-popover"><Link href={dash}>Open dashboard</Link><button onClick={logout}><LogOut size={15}/>Sign out</button></div>}</div> : <><Link href="/login" className="nav-login">Log in</Link><Link href="/register" className="nav-cta">Get started <span>↗</span></Link></>}</div>
      <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="caterpro-mobile-navigation"><span className={`hamburger-lines${open ? ' is-open' : ''}`}><i/><i/></span></button>
    </div>
    <AnimatePresence initial={false}>{open && <motion.div id="caterpro-mobile-navigation" className="mobile-nav-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduce ? 0 : .22 }}>
      <nav aria-label="Mobile navigation">{navLinks(true)}{user ? <><motion.div className="nav-link-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}><Link href={dash} onClick={() => setOpen(false)}>My dashboard</Link></motion.div><button className="mobile-logout" onClick={logout}>Sign out</button></> : <div className="mobile-nav-actions"><Link href="/login" onClick={() => setOpen(false)}>Log in</Link><Link href="/register" className="nav-cta" onClick={() => setOpen(false)}>Get started <span>↗</span></Link></div>}</nav>
    </motion.div>}</AnimatePresence>
  </header>;
}
