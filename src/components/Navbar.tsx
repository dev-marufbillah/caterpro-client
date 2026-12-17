'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import {ChevronDown,LogOut,Menu,UtensilsCrossed,UserRound,X} from 'lucide-react';
import {authClient} from '@/lib/auth';
import {clearAuthToken} from '@/lib/api';
export function Navbar(){
 const [user,setUser]=useState<any>(null),[open,setOpen]=useState(false),[drop,setDrop]=useState(false);
 const path=usePathname(),router=useRouter();
 useEffect(()=>{authClient.getSession().then((r:any)=>setUser(r?.data?.user||r?.user||null)).catch(()=>{});},[path]);
 useEffect(()=>{setOpen(false);setDrop(false)},[path]);
 async function logout(){try{await authClient.signOut()}catch{}clearAuthToken();setUser(null);setDrop(false);router.push('/')}
 const dash=user?`/dashboard/${user.role==='admin'?'admin':user.role==='manager'?'manager':'customer'}`:'';
 return <header className="site-nav-shell"><div className="container site-nav-inner">
  <Link href="/" className="site-brand" aria-label="CaterPro home"><span className="site-brand-mark"><UtensilsCrossed size={18}/></span><span><b>CaterPro</b><small>EVENTS, BEAUTIFULLY SERVED</small></span></Link>
  <nav className="site-nav-links" aria-label="Main navigation"><Link className={path==='/'?'active':''} href="/">Home</Link><Link className={path.startsWith('/packages')?'active':''} href="/packages">Catering services</Link><Link className={path==='/about'?'active':''} href="/about">About us</Link><Link className={path==='/contact'?'active':''} href="/contact">Contact</Link></nav>
  <div className="site-nav-actions">{user?<div className="account-menu"><button onClick={()=>setDrop(!drop)} className="account-trigger" aria-expanded={drop}><span className="account-avatar"><UserRound size={15}/></span><span>{user.name||'My account'}</span><ChevronDown size={14}/></button>{drop&&<div className="account-popover"><Link href={dash}>Open dashboard</Link><button onClick={logout}><LogOut size={15}/>Sign out</button></div>}</div>:<><Link href="/login" className="nav-login">Log in</Link><Link href="/register" className="nav-cta">Get started <span>↗</span></Link></>}</div>
  <button className="mobile-menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open}>{open?<X size={22}/>:<Menu size={22}/>}</button>
 </div>{open&&<div className="mobile-nav-panel"><nav aria-label="Mobile navigation"><Link href="/">Home</Link><Link href="/packages">Catering services</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link>{user?<><Link href={dash}>My dashboard</Link><button onClick={logout}>Sign out</button></>:<div className="mobile-nav-actions"><Link href="/login">Log in</Link><Link href="/register" className="nav-cta">Get started <span>↗</span></Link></div>}</nav></div>}</header>
}
