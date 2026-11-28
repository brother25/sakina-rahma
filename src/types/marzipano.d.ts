declare module 'marzipano' {
  export class Viewer {
    constructor(element: HTMLElement, options?: any);
    createScene(sceneConfig: any): any;
    switchScene(scene: any): void;
    startAutoRotate(speed?: number, delay?: number): void;
    stopAutoRotate(): void;
    setGyroscope(enabled: boolean): void;
    destroy(): void;
    view(): any;
  }

  export class EquirectGeometry {
    constructor(levels: Array<{ width: number }>);
  }

  export class RectilinearView {
    constructor(params?: any, limiter?: any);
    static limit: {
      traditional: (maxResolution: number, maxFov: number) => any;
    };
    clone(): RectilinearView;
  }

  export class ImageUrlSource {
    static fromString(url: string, options?: any): ImageUrlSource;
  }

  export class HotspotContainer {
    createHotspot(view: any, element: HTMLElement): any;
  }
}