'use client';
import {useEffect,useRef,useState} from 'react';
import {Action} from '@amazonic/design-system';
import tokens from '../../../../design-assets/tokens.json';
type Slide={eyebrow:string;title:string;text:string;photo:string;background:string;action:string};
export function ApproachSlider({slides,base,title,whatsapp,ui,pause,resume}:{slides:Slide[];base:string;title:string;whatsapp:string;ui:Record<string,string>;pause:string;resume:string}){
 const root=useRef<HTMLElement>(null),layers=useRef<(HTMLDivElement|null)[]>([]),index=useRef(0),busy=useRef(false),perform=useRef<(direction:number)=>void>(()=>{});
 const[active,setActive]=useState(0),[entering,setEntering]=useState<number|null>(null),[paused,setPaused]=useState(false),[focused,setFocused]=useState(false),[visible,setVisible]=useState(false);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');let timer:ReturnType<typeof setTimeout>|undefined;let frame=0,alive=true;
  const parts=(i:number)=>{const layer=layers.current[i]!;return {background:layer.querySelector<HTMLElement>('[data-background]')!,foreground:layer.querySelector<HTMLElement>('[data-foreground]')!,copy:layer.querySelector<HTMLElement>('[data-copy]')!};};
  const reset=(element:HTMLElement,value:string,opacity?:number)=>{element.style.transition='none';element.style.transform=`translateX(${value})`;if(opacity!==undefined)element.style.opacity=String(opacity);element.getBoundingClientRect();};
  const move=(element:HTMLElement,value:string,opacity?:number)=>{element.style.transition=reduced.matches?'none':'';element.style.transform=`translateX(${value})`;if(opacity!==undefined)element.style.opacity=String(opacity);};
  layers.current.forEach((_,i)=>{const p=parts(i);reset(p.background,i?'100vw':'0px');reset(p.foreground,i?'100%':'0%');reset(p.copy,'0px',i?0:1);});
  perform.current=(direction:number)=>{
   if(busy.current)return;const previous=index.current,next=(previous+direction+slides.length)%slides.length;if(next===previous)return;const outgoing=parts(previous),incoming=parts(next);
   busy.current=true;reset(incoming.background,`${direction*innerWidth}px`);reset(incoming.foreground,`${direction*100}%`);reset(incoming.copy,`${direction*40}px`,0);outgoing.copy.dataset.motion='out';incoming.copy.dataset.motion='in';setEntering(next);
   frame=requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!alive)return;move(outgoing.background,`${-direction*innerWidth}px`);move(incoming.background,'0px');move(outgoing.foreground,`${-direction*100}%`);move(incoming.foreground,'0%');move(outgoing.copy,`${-direction*40}px`,0);move(incoming.copy,'0px',1);}));
   timer=setTimeout(()=>{if(!alive)return;index.current=next;setActive(next);setEntering(null);busy.current=false;},reduced.matches?0:parseInt(tokens.transitionDuration.slide)+parseInt(tokens.transitionDelay.caption)+tokens.motion.approach.completionPaddingMs);
  };
  const observer=new IntersectionObserver(entries=>setVisible(!!entries[0]?.isIntersecting),{threshold:.1});if(root.current)observer.observe(root.current);
  return()=>{alive=false;if(timer)clearTimeout(timer);cancelAnimationFrame(frame);observer.disconnect();};
 },[slides.length]);
 useEffect(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)');let interval:ReturnType<typeof setInterval>|undefined;const sync=()=>{if(interval)clearInterval(interval);if(!paused&&!focused&&visible&&!document.hidden&&!reduced.matches)interval=setInterval(()=>perform.current(1),tokens.motion.approach.autoplayMs);};sync();reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);return()=>{if(interval)clearInterval(interval);reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);};},[paused,focused,visible,active]);
 return <section ref={root} id="approccio" data-section="approach" aria-label={title} className="relative h-[100svh] overflow-hidden text-paper" onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setFocused(false);}} onMouseEnter={()=>setFocused(true)} onMouseLeave={()=>setFocused(false)}>
  <h2 className="absolute left-4 top-12 z-30 bg-ink/80 px-2 py-1 text-base uppercase desk:left-20 desk:top-20">{title}</h2>
  {slides.map((slide,i)=>{const shown=i===active||i===entering;return <div key={slide.eyebrow} ref={e=>{layers.current[i]=e;}} aria-hidden={i!==(entering??active)} inert={i!==(entering??active)} className={`absolute inset-0 ${shown?'visible':'invisible'} ${i===entering?'z-20':i===active?'z-10':'z-0'}`}>
    <img data-background src={`${base}/media/${slide.background}.webp`} alt="" width={1600} height={1200} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-slide ease-slide motion-reduce:transition-none"/>
    <div className="absolute inset-0 bg-ink/10"/>
    <div className="absolute left-1/2 top-[20vh] h-[60vh] w-[90%] -translate-x-1/2 overflow-hidden desk:w-[450px]"><img data-foreground src={`${base}/media/${slide.photo}.webp`} alt="" width={450} height={600} loading="lazy" className="h-full w-full object-cover transition-transform delay-caption duration-slide ease-slide motion-reduce:transition-none"/></div>
    <div data-copy className="absolute left-[7%] top-[40%] w-[86%] max-w-[420px] bg-paper/95 p-5 text-ink transition-[transform,opacity] delay-caption duration-caption-in ease-text data-[motion=out]:duration-caption-out motion-reduce:transition-none desk:left-[60.76%] desk:top-1/2 desk:w-[420px]"><span className="mb-2 block text-xs">{slide.eyebrow}</span><h3 className="font-display text-[28px] leading-tight desk:text-[32px]">{slide.title}</h3><p className="mt-3 text-sm leading-relaxed">{slide.text}</p><div className="mt-5"><Action href={whatsapp}>{slide.action}</Action></div></div>
   </div>;})}
  <div className="absolute bottom-12 left-4 z-30 flex items-center gap-4 desk:bottom-20 desk:left-20"><button aria-label={ui.previousApproach} onClick={()=>perform.current(-1)} className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-paper bg-ink/70">←</button><button aria-label={ui.nextApproach} onClick={()=>perform.current(1)} className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-paper bg-ink/70">→</button><button onClick={()=>setPaused(!paused)} aria-pressed={paused} className="min-h-11 bg-ink/80 px-4 text-[10px]">{paused?resume:pause}</button><span className="bg-ink/80 px-2 text-xs" aria-live={focused?'polite':'off'}>{active+1} / {slides.length}</span></div>
  <span className="absolute bottom-4 right-4 z-30 bg-paper/95 px-2 py-1 text-[9px] text-ink">{ui.illustrative}</span>
 </section>;
}
