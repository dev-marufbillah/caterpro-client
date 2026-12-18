'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {useEffect,useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowDown,ArrowRight,ArrowUpRight,CalendarDays,Check,Clock3,HeartHandshake,Leaf,MessageCircle,ShieldCheck,Sparkles,UtensilsCrossed} from 'lucide-react';
import {request} from '@/lib/api';
import {PackageCard,PackageSkeleton,CateringPackage} from '@/components/PackageCard';
import {CulinaryStory} from '@/components/CulinaryStory';
const CinematicIngredients=dynamic(()=>import('@/components/CinematicIngredients').then(m=>m.CinematicIngredients),{ssr:false,loading:()=>null});

const strengths=[
  {icon:Leaf,title:'Thoughtful ingredients',body:'Every partner menu keeps its included dishes and details in view before you request.'},
  {icon:ShieldCheck,title:'Clear from the start',body:'See the fixed per-person price and minimum guest count before you make a plan.'},
  {icon:Clock3,title:'One calm workflow',body:'Follow your request from partner review through preparation and completion.'},
  {icon:HeartHandshake,title:'Pay after service',body:'The platform only opens payment after the catering has been marked complete.'},
];
const journey=[
  ['01','Explore','Browse real partner menus, prices and guest minimums.'],
  ['02','Choose','Open a package and share your date, location and guest count.'],
  ['03','Confirm','Your catering partner reviews the request and confirms next steps.'],
  ['04','Follow along','Track the event as preparation and service progress.'],
  ['05','Be present','Enjoy the gathering. Payment becomes available after completion.'],
];
const visualStories=[
  {image:'/images/story-02-preparation.jpg',label:'IN THE KITCHEN',title:'Care in every cut'},
  {image:'/images/story-05-catering-table.jpg',label:'AT THE TABLE',title:'Room to come together'},
  {image:'/images/story-06-celebration.jpg',label:'FOR THE MOMENT',title:'A setting made to welcome'},
];
const occasionIdeas=[
  {image:'/images/story-06-celebration.jpg',title:'Wedding receptions',copy:'A candlelit shared-table concept for a day made to bring people close.'},
  {image:'/images/story-05-catering-table.jpg',title:'Corporate gatherings',copy:'A polished dining idea for team celebrations, client evenings, and milestones.'},
  {image:'/images/story-02-preparation.jpg',title:'Family celebrations',copy:'A warm, welcoming meal concept for birthdays, reunions, and time together.'},
];

export default function Home(){
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const targets=document.querySelectorAll<HTMLElement>('.section-title,.experience-copy h2,.closing-copy h2,.assistant-feature-copy h2');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('heading-revealed');observer.unobserve(entry.target)}
  }),{threshold:.18,rootMargin:'0px 0px -35px 0px'});
  targets.forEach(el=>{el.classList.add('heading-reveal-pending');observer.observe(el)});
  return()=>observer.disconnect();
 },[]);
 const [packages,setPackages]=useState<CateringPackage[]>([]),[categories,setCategories]=useState<any[]>([]),[reviews,setReviews]=useState<any[]>([]),[loading,setLoading]=useState(true),[apiUnavailable,setApiUnavailable]=useState(false);
 useEffect(()=>{
  let live=true;
  Promise.allSettled([request<any>('/packages?limit=8&sort=newest'),request<any>('/categories'),request<any>('/testimonials')]).then(results=>{
   if(!live)return;
   const [p,c,r]=results;
   if(p.status==='fulfilled')setPackages(p.value.data||[]);else setApiUnavailable(true);
   if(c.status==='fulfilled')setCategories(c.value.data||[]);
   if(r.status==='fulfilled')setReviews(r.value.data||[]);
  }).finally(()=>{if(live)setLoading(false)});
  return()=>{live=false};
 },[]);
 const menus=packages.flatMap(p=>(p.menuItems||[]).map((item:any)=>({...item,packageName:p.name,packageId:p._id}))).slice(0,6);
 function openAssistant(){window.dispatchEvent(new Event('caterpro:open-assistant'));}
 return <main className="home-editorial">
  <section className="cinema-hero" aria-labelledby="hero-title">
   <div className="cinema-hero-stage" aria-label="Illustrative plated catering concept">
    <img className="cinema-hero-image" src="/images/caterpro-showpiece.jpg" alt="Illustrative sharing platter concept; not a current partner package" fetchPriority="high"/>
    <CinematicIngredients/>
    <span className="hero-dish-callout hero-dish-callout-one"><i/>Finished with care</span>
    <span className="hero-dish-callout hero-dish-callout-two"><i/>A generous centrepiece</span>
    <span className="hero-stage-caption">ILLUSTRATIVE DISH CONCEPT <b>·</b> NOT A LIVE MENU</span>
    <span className="hero-stage-index">A TABLE, MADE TO GATHER <i>01 — 06</i></span>
   </div>
   <div className="container cinema-hero-inner">
    <div className="cinema-copy">
     <span className="eyebrow">A BETTER WAY TO GATHER · DHAKA</span>
     <h1 id="hero-title"><span className="hero-title-line">The table is</span><em className="hero-title-line">where it begins.</em></h1>
     <p>Find the menu, people and details that bring your occasion together—thoughtfully, from the first idea to the final course.</p>
     <div className="cinema-actions"><Link href="/packages" className="btn btn-primary">Explore real menus <ArrowRight size={17}/></Link><Link href="/about" className="hero-text-link">The CaterPro approach <ArrowUpRight size={16}/></Link></div>
    </div>
    <a href="#story-intro" className="hero-scroll"><span>SCROLL TO SEE THE PROCESS</span><i><ArrowDown size={14}/></i></a>
   </div>
  </section>

  <section id="story-intro" className="editorial-intro"><div className="container editorial-intro-inner"><span className="eyebrow">A CaterPro table story</span><p>First, there is a table.<br/><em>Then, everything that brings it to life.</em></p><span className="intro-side">FRESH INGREDIENTS · CONSIDERED MENUS · SHARED MOMENTS</span></div></section>
  <CulinaryStory/>

  <section id="packages" className="section package-feature-section"><div className="container">
   <div className="section-heading-row"><div><span className="eyebrow">THE MENU, MADE CLEAR</span><h2 className="section-title">Start with something<br/><em>worth gathering for.</em></h2><p className="section-copy">Real packages from CaterPro partners, with included menu items, minimum guests and fixed per-person prices.</p></div><Link href="/packages" className="text-link">Browse the collection <ArrowUpRight size={17}/></Link></div>
   <div className="grid-auto package-feature-grid">{loading?[0,1,2].map(i=><PackageSkeleton key={i}/>):packages.length?packages.slice(0,3).map((p,i)=><motion.div key={p._id} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{delay:i*.08}}><PackageCard pkg={p}/></motion.div>):<div className="empty-editorial"><span className="eyebrow">MENUS WILL APPEAR HERE</span><h3>{apiUnavailable?'The live catalogue is temporarily unavailable.':'The partner catalogue is getting ready.'}</h3><p>{apiUnavailable?'Please try the package collection again when the service is available.':'No package records are currently published. We do not display sample prices or invented menus.'}</p><Link href="/packages" className="btn btn-forest">Open package collection <ArrowRight size={16}/></Link></div>}</div>
  </div></section>

  <section className="experience-editorial"><div className="experience-image-wrap"><img src="/images/story-04-plating.jpg" alt="Illustrative chef finishing an artful plated dish" loading="lazy"/><span className="image-stamp">THE CRAFT<br/>BEHIND THE TABLE</span></div><div className="experience-copy"><span className="eyebrow">THE CULINARY EXPERIENCE</span><h2>Good hosting is<br/><em>felt in the details.</em></h2><p>From the care behind a menu to the clarity of an event plan, CaterPro brings the practical pieces into one place—so the gathering can take centre stage.</p><div className="experience-points">{['See menu items before you book','Know the fixed price per guest','Follow event progress in your dashboard'].map(t=><div key={t}><span><Check size={15}/></span>{t}</div>)}</div><Link href="/about" className="text-link">Discover the CaterPro approach <ArrowUpRight size={17}/></Link></div></section>

  <section className="services-section"><div className="container"><div className="section-heading-row"><div><span className="eyebrow">OCCASIONS, CONSIDERED</span><h2 className="section-title">Different reasons.<br/><em>One shared table.</em></h2><p className="section-copy">Explore the occasion categories currently published by CaterPro partners.</p></div><UtensilsCrossed size={40} strokeWidth={1} className="service-signature"/></div>{categories.length?<div className="service-list">{categories.slice(0,8).map((category:any,i:number)=><Link key={category._id||category.name} href={`/packages?category=${encodeURIComponent(category.name)}`} className="service-row"><span className="service-index">0{i+1}</span><span className="service-name">{category.name}</span><span className="service-note">{category.description||'View available menus'}</span><ArrowUpRight size={18}/></Link>)}</div>:<div className="empty-line"><span>{loading?'Loading live occasion categories…':'No occasion categories have been published yet.'}</span>{!loading&&<Link href="/packages">Check the package catalogue <ArrowRight size={15}/></Link>}</div>}</div></section>

  <section className="occasion-ideas-section"><div className="container"><div className="section-heading-row"><div><span className="eyebrow">OCCASION INSPIRATION</span><h2 className="section-title">A few ways to<br/><em>bring people together.</em></h2><p className="section-copy">Explore the kind of gatherings you might plan with CaterPro. These are visual concepts, not listings or promises of a currently available service.</p></div><span className="occasion-ideas-mark">A TABLE<br/>FOR EVERY<br/>STORY</span></div><div className="occasion-ideas-grid">{occasionIdeas.map((idea,i)=><motion.article key={idea.title} className="occasion-idea-card" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{delay:i*.08}}><div className="occasion-idea-image"><img src={idea.image} alt="Illustrative catering scene; not a record of an actual event" loading="lazy"/><span>ILLUSTRATIVE IDEA · 0{i+1}</span></div><div className="occasion-idea-copy"><span className="eyebrow">AN OCCASION TO IMAGINE</span><h3>{idea.title}</h3><p>{idea.copy}</p></div></motion.article>)}</div><div className="occasion-ideas-note"><span>Illustrative concepts only. Menus, pricing, dates, and service availability depend on real partner listings and require confirmation.</span><Link href="/contact" className="text-link">Ask about your occasion <ArrowUpRight size={16}/></Link></div></div></section>

  <section className="menu-notes"><div className="container menu-notes-grid"><div><span className="eyebrow">A CLOSER LOOK AT THE MENU</span><h2 className="section-title">Little details.<br/><em>Real dishes.</em></h2><p className="section-copy">Menu highlights below are pulled from published packages. Each dish belongs to its partner’s actual menu.</p><Link href="/packages" className="text-link">See every included dish <ArrowUpRight size={17}/></Link></div><div className="menu-note-list">{menus.length?menus.map((item:any,i:number)=><Link href={`/packages/${item.packageId}`} className="menu-note" key={`${item.packageId}-${item.name}-${i}`}><span className="menu-note-index">0{i+1}</span><span><b>{item.name}</b><small>{item.category||'Included menu'} · {item.packageName}</small></span><ArrowUpRight size={15}/></Link>):<div className="empty-menu">{loading?'Checking published menus…':'Menu highlights will appear when partners publish package dishes.'}</div>}</div></div></section>

  <section className="process-section"><div className="container"><div className="process-heading"><span className="eyebrow">A CLEAR PATH, FROM FIRST IDEA TO FULL TABLE</span><h2 className="section-title">Five steps to<br/><em>being in the moment.</em></h2></div><div className="process-track">{journey.map(([n,title,copy],i)=><motion.article key={n} className="process-step" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{delay:i*.08}}><span className="process-number">{n}</span><span className="process-dot" aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></motion.article>)}</div><div className="process-cta"><Link href="/packages" className="btn btn-primary">Find your menu <ArrowRight size={16}/></Link><span><CalendarDays size={16}/> Clear pricing · progress you can follow</span></div></div></section>

  <section className="visual-stories"><div className="container"><div className="section-heading-row"><div><span className="eyebrow">A SENSE OF THE SETTING</span><h2 className="section-title">A little atmosphere<br/><em>for what’s ahead.</em></h2></div><p className="visual-disclaimer">Illustrative, AI-created imagery for visual direction—not a portfolio of past CaterPro events.</p></div><div className="visual-story-grid">{visualStories.map((story,i)=><motion.article key={story.image} className={`visual-story visual-story-${i+1}`} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.1}}><img src={story.image} alt={`${story.title} — illustrative scene`} loading="lazy"/><div className="visual-story-overlay"/><div className="visual-story-copy"><span>{story.label}</span><h3>{story.title}</h3><small>VISUAL CONCEPT</small></div></motion.article>)}</div></div></section>

  <section className="strength-section"><div className="container"><div className="strength-heading"><span className="eyebrow">THE CATERPRO PROMISE</span><h2 className="section-title">Thoughtful planning.<br/><em>No guesswork.</em></h2><p className="section-copy">A practical platform built around transparent menus, partner-reviewed bookings and a clear event lifecycle.</p></div><div className="strength-list">{strengths.map((item,i)=><motion.article key={item.title} className="strength-item" initial={{opacity:0,x:14}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.25}} transition={{delay:i*.06}}><span className="strength-count">0{i+1}</span><item.icon size={22} strokeWidth={1.4}/><div><h3>{item.title}</h3><p>{item.body}</p></div></motion.article>)}</div></div></section>

  {reviews.length>0&&<section className="testimonial-section"><div className="container"><span className="eyebrow">FROM THE PEOPLE WHO HAVE SHARED A NOTE</span><h2 className="section-title">Words from real guests.</h2><div className="testimonial-grid">{reviews.slice(0,3).map((review:any)=><article className="testimonial" key={review._id}><div className="testimonial-stars" aria-label={`${review.rating||0} out of 5 stars`}>{'★'.repeat(Math.min(5,Math.max(0,Number(review.rating)||0)))}</div><blockquote>“{review.comment}”</blockquote><div className="testimonial-author"><span>{review.name?.slice(0,1)||'G'}</span><div><b>{review.name||'CaterPro guest'}</b><small>{review.role||'Verified customer'}</small></div></div></article>)}</div></div></section>}

  <section className="assistant-feature"><div className="container assistant-feature-inner"><div className="assistant-mark"><Sparkles size={26}/><span>CP<br/>AI</span></div><div className="assistant-feature-copy"><span className="eyebrow">A HELPFUL PLACE TO START</span><h2>Tell us about your gathering.</h2><p>Ask the CaterPro Assistant to explore currently published menus. Recommendations are grounded in the live package catalogue.</p></div><button type="button" onClick={openAssistant} className="btn btn-primary">Ask the assistant <MessageCircle size={16}/></button></div></section>

  <section className="closing-section"><img src="/images/story-05-catering-table.jpg" alt="Illustrative table prepared for a shared meal" loading="lazy"/><div className="closing-shade"/><div className="container closing-copy"><span className="eyebrow">WHEN YOU’RE READY</span><h2>Let’s make your<br/><em>event feel like yours.</em></h2><p>Explore real partner menus and start with the details you already know.</p><Link href="/packages" className="btn btn-primary">Explore catering <ArrowRight size={16}/></Link></div><span className="closing-footnote">EVENTS, BEAUTIFULLY SERVED.</span></section>
 </main>;
}
