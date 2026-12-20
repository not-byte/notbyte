"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/providers";
import { createSurface } from "./surface";

export default function Header({ ambient = false }: { ambient?: boolean }) {
    const ref = useRef<HTMLDivElement>(null);
    const slot = useRef<HTMLDivElement>(null);
    const elapsed = useRef(0);
    const { resolvedTheme } = useTheme();

    useEffect(() => {
        const canvas = ref.current;
        const target = ambient ? canvas : slot.current;
        const hero = canvas?.parentElement;
        if (!canvas || !target || !hero) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        const mobile = window.matchMedia("(max-width: 767px)");
        let visible = false;
        let frame = 0;
        let lastDraw = 0;
        let resumeTimer: number | undefined;
        let preparedFor = "";
        let renderer: ReturnType<typeof createSurface> | undefined;

        // Load, resize and intersection callbacks can all fire in the same frame.
        const prepare = () => {
            if (!canvas.clientWidth || !canvas.clientHeight) return;
            const key = [
                canvas.clientWidth,
                canvas.clientHeight,
                target.offsetWidth,
                target.offsetHeight,
                target.offsetLeft,
                target.offsetTop,
                hero.clientHeight,
                window.devicePixelRatio,
                mobile.matches,
            ].join("/");
            if (key === preparedFor) return;
            preparedFor = key;
            renderer ??= createSurface(canvas);
            renderer.prepare({
                bounds: canvas.getBoundingClientRect(),
                anchor: target.getBoundingClientRect(),
                hero: hero.clientHeight,
                dpr: window.devicePixelRatio,
                dark: resolvedTheme === "dark",
                ambient,
            });
        };

        const animate = (now: number) => {
            const delta = now - lastDraw;
            const fps = mobile.matches ? 10 : 24;
            const interval = 1000 / fps;
            if (delta >= interval - 1) {
                elapsed.current += delta / 1000;
                lastDraw = now;
                renderer?.draw(elapsed.current, true);
            }
            frame = requestAnimationFrame(animate);
        };

        const start = () => {
            prepare();
            if (!renderer) return;
            renderer.draw(elapsed.current, !reducedMotion.matches);
            if (!reducedMotion.matches) {
                lastDraw = performance.now();
                frame = requestAnimationFrame(animate);
            }
        };

        const updateAnimation = () => {
            cancelAnimationFrame(frame);
            if (visible && !document.hidden && resumeTimer === undefined) {
                frame = requestAnimationFrame(start);
            }
        };

        const onScroll = () => {
            if (!visible || !mobile.matches || reducedMotion.matches) return;
            cancelAnimationFrame(frame);
            window.clearTimeout(resumeTimer);
            resumeTimer = window.setTimeout(() => {
                resumeTimer = undefined;
                updateAnimation();
            }, 120);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updateAnimation();
        });
        const resizer = new ResizeObserver(updateAnimation);
        resizer.observe(canvas);
        if (!ambient) resizer.observe(target);
        resizer.observe(hero);
        observer.observe(canvas);
        reducedMotion.addEventListener("change", updateAnimation);
        document.addEventListener("visibilitychange", updateAnimation);

        return () => {
            cancelAnimationFrame(frame);
            window.clearTimeout(resumeTimer);
            window.removeEventListener("scroll", onScroll);
            renderer?.dispose();
            observer.disconnect();
            resizer.disconnect();
            reducedMotion.removeEventListener("change", updateAnimation);
            document.removeEventListener("visibilitychange", updateAnimation);
        };
    }, [ambient, resolvedTheme]);

    return (
        <>
            <div
                ref={ref}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-full w-full`}
            />
            {!ambient && (
                <div
                    ref={slot}
                    aria-hidden="true"
                    className="hero-logo-slot pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
            )}
        </>
    );
}
