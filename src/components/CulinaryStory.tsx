'use client';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const scenes = [
  { eyebrow: '01 · THE BEGINNING', title: 'It starts with something fresh.', copy: 'Seasonal ingredients set the tone. The menu comes together around the occasion, the people, and the details that matter to you.', image: '/images/story-01-ingredients.jpg', alt: 'Fresh ingredients arranged on a preparation counter' },
  { eyebrow: '02 · PREPARATION', title: 'Care in every considered detail.', copy: 'A practiced hand prepares the ingredients, making room for the cooking, the finishing, and all the little things guests remember.', image: '/images/story-02-preparation.jpg', alt: 'A chef preparing vegetables and herbs' },
  { eyebrow: '03 · THE KITCHEN', title: 'Then the kitchen comes alive.', copy: 'A little warmth, fragrant herbs, and the rhythm of a busy kitchen turn a collection of ingredients into a shared meal.', image: '/images/story-03-cooking.jpg', alt: 'Vegetables cooking in a pan with soft rising steam' },
  { eyebrow: '04 · THE FINISH', title: 'A final touch. A generous plate.', copy: 'A plated-dish concept, created to show the care behind a CaterPro gathering. Actual menus vary by partner and published package.', image: '/images/caterpro-showpiece.jpg', alt: 'Illustrative plated catering dish concept, not a published package' },
  { eyebrow: '05 · THE TABLE', title: 'Make room for everyone.', copy: 'The table is set, the details find their place, and the occasion begins to feel like yours.', image: '/images/story-05-catering-table.jpg', alt: 'Illustrative dining table prepared for a gathering' },
  { eyebrow: '06 · THE MOMENT', title: 'Now, be here for the moment.', copy: 'Explore current partner menus and shape a gathering around the people you are bringing together.', image: '/images/story-06-celebration.jpg', alt: 'Illustrative candlelit dining room ready for guests' },
];

export function CulinaryStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progressWidth = useTransform(scrollYProgress, v => `${Math.max(0, Math.min(100, v * 100))}%`);
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const next = Math.min(scenes.length - 1, Math.floor(v * scenes.length));
    setActive(current => current === next ? current : next);
  });
  function goTo(index: number) {
    if (!sectionRef.current) return;
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (sectionRef.current.offsetHeight / scenes.length) * index, behavior: reduce ? 'auto' : 'smooth' });
  }

  return <section id="culinary-story" ref={sectionRef} className="story-scroll" style={{ height: `${scenes.length * 100}svh` }} aria-label="From fresh ingredients to a CaterPro gathering">
    <div className={`story-pin story-scene-${active + 1}`}>
      <div className="story-topline"><span>THE CATERPRO TABLE</span><span>FROM FIRST INGREDIENT TO FIRST TOAST</span></div>
      <div className="story-layout">
        <div className="story-copy-wrap" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} className="story-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reduce ? 0 : .42 }}>
              <span className="eyebrow">{scenes[active].eyebrow}</span>
              <h2>{scenes[active].title}</h2>
              <p>{scenes[active].copy}</p>
              {active === scenes.length - 1 && <Link className="story-cta" href="/packages">Explore real partner menus <ArrowUpRight size={16}/></Link>}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className={`story-art story-art-step-${active + 1}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={scenes[active].image} className="story-art-frame" initial={{ opacity: 0, scale: reduce ? 1 : .965, y: reduce ? 0 : 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: reduce ? 1 : 1.018 }} transition={{ duration: reduce ? 0 : .62, ease: [.22, .61, .36, 1] }}>
              <img src={scenes[active].image} alt={scenes[active].alt} loading={active < 2 ? 'eager' : 'lazy'} decoding="async"/>
              <figcaption><span>ILLUSTRATIVE CATERING STORY</span><span>0{active + 1} / 06</span></figcaption>
            </motion.figure>
          </AnimatePresence>
          {active === 3 && <div className="dish-callouts" aria-hidden="true"><span className="dish-callout dish-callout-a">Thoughtful preparation</span><span className="dish-callout dish-callout-b">A generous centrepiece</span><span className="dish-callout dish-callout-c">Finished with care</span></div>}
          <span className="story-art-note">VISUAL CONCEPT · NOT A LIVE MENU</span>
        </div>
      </div>
      <div className="story-controls">
        <div className="story-progress-track"><motion.span style={{ width: progressWidth }}/></div>
        <div className="story-step-nav" aria-label="Culinary story scenes">{scenes.map((scene, i) => <button key={scene.eyebrow} onClick={() => goTo(i)} className={active === i ? 'is-active' : ''} aria-label={`Go to scene ${i + 1}: ${scene.eyebrow}`} aria-current={active === i ? 'step' : undefined}><span>0{i + 1}</span><b>{scene.eyebrow.split('· ')[1]}</b><i/></button>)}</div>
      </div>
      <span className="story-scroll-hint"><ArrowDown size={14}/> Keep moving</span>
    </div>
    <div className="story-reduced-fallback section"><div className="container"><div className="story-intro"><span className="eyebrow">A CaterPro table, from first ingredient to first toast</span><h2 className="section-title">Made to bring people closer.</h2><p className="section-copy">A visual story of the care behind a gathering. Illustrative imagery, not a record of a specific event.</p></div><div className="story-reduced-grid">{scenes.map(scene => <article key={scene.eyebrow} className="story-reduced-card"><img src={scene.image} alt={scene.alt}/><div><span className="eyebrow">{scene.eyebrow}</span><h3>{scene.title}</h3><p>{scene.copy}</p></div></article>)}</div></div></div>
  </section>;
}
