export interface SliderController {
  next(): void;
  previous(): void;
  setPaused(paused: boolean): void;
  dispose(): void;
}
export interface SliderPort {
  mount(root: HTMLElement, onChange: (index:number) => void): SliderController;
}
