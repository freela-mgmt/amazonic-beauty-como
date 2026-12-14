import { AbstractFactory, JsonConfigManager } from '@amazonic/core';
import type { SliderPort } from '../../../domain/ports/slider/slider.port';
import { SwiperSliderAdapter } from '../../adapters/slider/swiper/swiper-slider.adapter';
import settings from '../../../../config/default.json';
class SliderFactory extends AbstractFactory<SliderPort,SliderPort> {
  protected makeInfra(){const provider=this.config.get().infra.slider.provider;const registry:Record<string,()=>SliderPort>={swiper:()=>new SwiperSliderAdapter()};if(!registry[provider])throw new Error('Unknown slider provider');return registry[provider]();}
  protected makeService(adapter:SliderPort){return adapter;}
}
export function makeSlider(){return new SliderFactory(new JsonConfigManager(settings)).make();}
