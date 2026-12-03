declare module 'mind-ar/dist/mindar-image-three.prod.js' {
  export const MindARThree: new (options: Record<string, unknown>) => any;
}

declare module 'mind-ar/src/image-target/compiler.js' {
  export class Compiler {
    compileImageTargets(images: HTMLImageElement[], onProgress?: (progress: number) => void): Promise<unknown>;
    exportData(): Promise<ArrayBuffer | Uint8Array>;
  }
}
