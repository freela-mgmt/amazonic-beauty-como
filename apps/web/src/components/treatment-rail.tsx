'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import type {SliderController} from '../domain/ports/slider/slider.port';
import {mountSlider} from '../lib/client/slider';
export function TreatmentRail({children,count,ui}:{children:ReactNode;count:number;ui:Record<string,string>}){
 const root=useRef<HTMLDivElement>(null),control=useRef<SliderController|null>(null);const[index,setIndex]=useState(0),[paused,setPaused]=useState(false),[focused,setFocused]=useState(false);
 useEffect(()=>{if(!root.current)return;const instance=mountSlider(root.current,setIndex);control.current=instance;return()=>{instance.dispose();control.current=null;};},[]);
 useEffect(()=>control.current?.setPaused(paused),[paused]);
 return <div className="flex w-full flex-col gap-4" onFocusCapture={()=>{setFocused(true);control.current?.setPaused(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node)){setFocused(false);control.current?.setPaused(paused);}}}>
  <div ref={root} role="region" aria-label={ui.gallery} className="swiper relative w-full touch-pan-y overflow-hidden"><div className="swiper-wrapper relative flex w-full transition-transform duration-rail ease-rail">{children}</div></div>
  <div className="mt-6 flex items-center justify-center gap-2"><button aria-label={ui.previous} onClick={()=>control.current?.previous()} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/40">←</button><button aria-label={ui.next} onClick={()=>control.current?.next()} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/40">→</button><button aria-pressed={paused} onClick={()=>setPaused(!paused)} className="min-h-11 rounded-full border border-ink/40 px-4 text-[10px]">{paused?ui.resume:ui.pause}</button></div><p aria-live={focused?"polite":"off"} aria-atomic="true" className="text-center text-xs">{ui.position} {index+1} / {count}</p>
 </div>;
}
