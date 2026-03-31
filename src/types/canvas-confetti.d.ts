declare module "canvas-confetti" {
    namespace confetti {
        interface Options {
            [key: string]: any;
            angle?: number;
            canvas?: HTMLCanvasElement | null;
            colors?: string[];
            decay?: number;
            disableForReducedMotion?: boolean;
            drift?: number;
            flat?: boolean;
            gravity?: number;
            origin?: { x: number; y: number };
            particleCount?: number;
            resize?: boolean;
            scalar?: number;
            shapes?: Shape[];
            spread?: number;
            startVelocity?: number;
            ticks?: number;
            useWorker?: boolean;
            zIndex?: number;
        }

        type Shape = unknown;
    }

    type ConfettiInstance = (options?: confetti.Options) => void;

    interface ConfettiFn {
        (options?: confetti.Options): void;
        create(
            canvas?: HTMLCanvasElement | null,
            options?: { resize?: boolean; useWorker?: boolean }
        ): ConfettiInstance;
        shapeFromPath(options: { path: string; [key: string]: any }): confetti.Shape;
        shapeFromText(options: { text: string; [key: string]: any }): confetti.Shape;
    }

    const confetti: ConfettiFn;

    export default confetti;
}
