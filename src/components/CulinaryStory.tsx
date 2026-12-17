'use client';
import {useRef,useState} from 'react';
import {AnimatePresence,motion,useMotionValueEvent,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import {ArrowDown,ArrowUpRight} from 'lucide-react';
import Link from 'next/link';

const scenes=[
  {eyebrow:'01 · THE BEGINNING',title:'The best moments start with what is fresh.',copy:'Market-fresh produce, fragrant herbs and a little room to imagine what the table could become.',image:'/images/story-01-ingredients.jpg',alt:'Fresh seasonal produce and spices on a chef’s preparation counter'},
  {eyebrow:'02 · PREPARATION',title:'Every detail, considered.',copy:'A practiced hand, a sharp knife, ingredients prepared with care before the first guest arrives.',image:'/images/story-02-preparation.jpg',alt:'A chef carefully preparing vegetables and herbs'},
  {eyebrow:'03 · THE KITCHEN',title:'A little warmth changes everything.',copy:'Aromatics meet the pan. The kitchen comes alive, and anticipation begins to gather.',image:'/images/story-03-cooking.jpg',alt:'Vegetables cooking in a copper pan with soft rising steam'},
  {eyebrow:'04 · THE FINISH',title:'Made with care. Plated with intention.',copy:'A final herb, a warm plate, a composition that makes the first course feel like a welcome.',image:'/images/story-04-plating.jpg',alt:'A chef finishing a beautifully plated meal'},
  {eyebrow:'05 · THE TABLE',title:'A place for everyone to come together.',copy:'The menu finds its place among candlelight, linen and the people you are bringing close.',image:'/images/story-05-catering-table.jpg',alt:'A refined catering table with prepared dishes and warm candlelight'},
  {eyebrow:'06 · THE MOMENT',title:'And then, the moment is yours.',copy:'The room settles. The plates are ready. What matters most is being there together.',image:'/images/story-06-celebration.jpg',alt:'An elegant celebration dining room prepared for guests'},
];

export function CulinaryStory(){
  const sectionRef=useRef<HTMLElement|null>(null);
  const [active,setActive]=useState(0);
  const reduce=useReducedMotion()??false;
  const {scrollYProgress}=useScroll({target:sectionRef,offset:['start start','end end']});
  const progressWidth=useTransform(scrollYProgress,v=>`${Math.max(0,Math.min(100,v*100))}%`);
  useMotionValueEvent(scrollYProgress,'change',v=>{
    const next=Math.min(scenes.length-1,Math.floor(v*scenes.length));
    setActive(current=>current===next?current:next);
  });
  function goTo(index:number){
    if(!sectionRef.current)return;
    const top=sectionRef.current.getBoundingClientRect().top+window.scrollY;
    window.scrollTo({top:top+(sectionRef.current.offsetHeight/scenes.length)*index,behavior:reduce?'auto':'smooth'});
  }
  return <section id="culinary-story" ref={sectionRef} className="story-scroll" style={{height:`${scenes.length*100}svh`}} aria-label="A cinematic culinary story">
    <div className="story-pin">
      <AnimatePresence mode="sync" initial={false}>
        <motion.img key={scenes[active].image} src={scenes[active].image} alt={scenes[active].alt} className="story-image" initial={{opacity:0,scale:1.045}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:1.015}} transition={{duration:.8,ease:[.22,.61,.36,1]}} loading={active===0?'eager':'lazy'} decoding="async"/>
      </AnimatePresence>
      <div className="story-shade" aria-hidden="true"/>
      <div className="story-grain" aria-hidden="true"/>
      <div className="story-topline"><span>THE CATERPRO TABLE</span><span>FROM MARKET TO MOMENT</span></div>
      <div className="story-copy-wrap" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} className="story-copy" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.45}}>
            <span className="eyebrow">{scenes[active].eyebrow}</span>
            <h2>{scenes[active].title}</h2>
            <p>{scenes[active].copy}</p>
            {active===scenes.length-1&&<Link className="story-cta" href="/packages">Explore the menus <ArrowUpRight size={16}/></Link>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="story-controls">
        <div className="story-progress-track"><motion.span style={{width:progressWidth}}/></div>
        <div className="story-step-nav" aria-label="Culinary story scenes">{scenes.map((scene,i)=><button key={scene.eyebrow} onClick={()=>goTo(i)} className={active===i?'is-active':''} aria-label={`Go to scene ${i+1}: ${scene.eyebrow}`} aria-current={active===i?'step':undefined}><span>0{i+1}</span><i/></button>)}</div>
      </div>
      <span className="story-scroll-hint"><ArrowDown size={14}/> Keep moving</span>
    </div>
    <div className="story-reduced-fallback section"><div className="container"><div className="story-intro"><span className="eyebrow">A CaterPro table, from first ingredient to first toast</span><h2 className="section-title">Made to bring people closer.</h2><p className="section-copy">A visual story of the care behind a gathering. Illustrative imagery, not a record of a specific event.</p></div><div className="story-reduced-grid">{scenes.map(scene=><article key={scene.eyebrow} className="story-reduced-card"><img src={scene.image} alt={scene.alt}/><div><span className="eyebrow">{scene.eyebrow}</span><h3>{scene.title}</h3><p>{scene.copy}</p></div></article>)}</div></div></div>
  </section>;
}
