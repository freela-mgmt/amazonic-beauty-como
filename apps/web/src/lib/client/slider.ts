import { makeSlider } from '../../infra/factories/slider/slider.factory';
export function mountSlider(root:HTMLElement,onChange:(index:number)=>void){return makeSlider().mount(root,onChange);}
