'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface SequenceSectionProps {
    sequencePath: string;
    frameCount: number;
    startFrame?: number; // New prop to skip initial frames
    className?: string; // Outer container (track)
    stickyClassName?: string; // Inner sticky container
    children?: React.ReactNode;
}

export default function SequenceSection({
    sequencePath,
    frameCount,
    startFrame = 0,
    className = "h-[300vh] relative",
    stickyClassName = "sticky top-0 h-screen w-full overflow-hidden",
    children
}: SequenceSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 0; i < frameCount; i++) {
                const promise = new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    // Adjust index by startFrame
                    // logical index 'i' maps to file 'startFrame + i'
                    const targetIndex = startFrame + i;
                    const formattedIndex = targetIndex.toString().padStart(3, '0');
                    img.src = `${sequencePath}/frame_${formattedIndex}.png`;
                    img.onload = () => {
                        loadedImages[i] = img;
                        resolve();
                    };
                    img.onerror = () => {
                        // Be lenient with errors if we exceed bounds due to trimming
                        // console.warn(`Failed to load image index ${targetIndex}`);
                        resolve();
                    }
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, [sequencePath, frameCount, startFrame]);

    useEffect(() => {
        if (!isLoaded || images.length === 0) return;

        const render = (index: number) => {
            const canvas = canvasRef.current;
            const context = canvas?.getContext('2d');
            if (!canvas || !context) return;

            const img = images[Math.round(index)];
            if (!img) return;

            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Object-fit: cover logic
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        const unsubscribe = currentIndex.on('change', (latest) => {
            render(latest);
        });

        // Initial render
        render(currentIndex.get());

        return () => unsubscribe();
    }, [currentIndex, isLoaded, images]);

    return (
        <div ref={containerRef} className={className}>
            <div className={stickyClassName}>
                <canvas ref={canvasRef} className="block w-full h-full object-cover" />

                {/* Overlay Content */}
                <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
                    {children}
                </div>
            </div>
        </div>
    );
}
