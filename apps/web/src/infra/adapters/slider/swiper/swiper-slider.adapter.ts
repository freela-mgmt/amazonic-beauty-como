import Swiper from 'swiper';
import { Autoplay } from 'swiper/modules';
import type { SliderPort } from '../../../../domain/ports/slider/slider.port';

export class SwiperSliderAdapter implements SliderPort {
  mount(root:HTMLElement,onChange:(index:number)=>void) {
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let paused=false,activated=false,timer:ReturnType<typeof setTimeout>|undefined;
    const instance=new Swiper(root,{
      modules:[Autoplay],loop:true,slidesPerView:'auto',spaceBetween:16,slidesOffsetBefore:16,
      slidesOffsetAfter:0,slidesPerGroup:1,speed:reduced.matches?0:600,
      autoplay:{delay:2000,disableOnInteraction:false,pauseOnMouseEnter:true},
      on:{slideChange(swiper){onChange(swiper.realIndex);}},
    });
    instance.autoplay.stop();
    const sync=()=>{
      instance.params.speed=reduced.matches?0:600;
      if(paused||reduced.matches||document.hidden||!activated)instance.autoplay.stop();
      else instance.autoplay.start();
    };
    const observer=new IntersectionObserver(entries=>{
      if(entries[0]?.isIntersecting&&entries[0].intersectionRatio>=.9&&!activated){
        activated=true;timer=setTimeout(sync,1000);observer.disconnect();
      }
    },{threshold:.9});
    observer.observe(root);reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
    return {
      next:()=>instance.slideNext(),previous:()=>instance.slidePrev(),
      setPaused(value:boolean){paused=value;sync();},
      dispose(){if(timer)clearTimeout(timer);observer.disconnect();reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);instance.destroy(true,true);},
    };
  }
}
