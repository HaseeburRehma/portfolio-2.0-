'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const CLICKABLE = 'a, button, summary, input, textarea, select, [data-cursor]';

const CustomCursor = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);

    useGSAP(() => {
        const cursor = cursorRef.current;
        const label = labelRef.current;
        if (!cursor || !label || !window.matchMedia('(pointer: fine)').matches) return;

        const root = document.documentElement;
        const xTo = gsap.quickTo(cursor, 'x', { duration: 0.12, ease: 'power2.out' });
        const yTo = gsap.quickTo(cursor, 'y', { duration: 0.12, ease: 'power2.out' });

        const onMove = (e: PointerEvent) => {
            // first sighting: jump there instead of sliding in from the corner
            if (cursor.dataset.visible !== 'true') gsap.set(cursor, { x: e.clientX, y: e.clientY });
            xTo(e.clientX);
            yTo(e.clientY);
            cursor.dataset.visible = 'true';
        };
        // The label says what a click will do: a word from data-cursor, else "click".
        const onOver = (e: PointerEvent) => {
            const target = e.target instanceof Element ? e.target : null;
            const hit = target?.closest<HTMLElement>(CLICKABLE);
            cursor.dataset.state = hit ? 'pointer' : 'default';
            label.textContent = hit
                ? (hit.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? 'click')
                : 'you';
        };
        const onDown = () => (cursor.dataset.pressed = 'true');
        const onUp = () => (cursor.dataset.pressed = 'false');
        const onLeave = () => (cursor.dataset.visible = 'false');

        root.classList.add('cursor-on');
        window.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('pointerover', onOver, { passive: true });
        window.addEventListener('pointerdown', onDown, { passive: true });
        window.addEventListener('pointerup', onUp, { passive: true });
        root.addEventListener('mouseleave', onLeave);

        return () => {
            root.classList.remove('cursor-on');
            window.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerover', onOver);
            window.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointerup', onUp);
            root.removeEventListener('mouseleave', onLeave);
        };
    });

    return (
        <div
            className="cursor"
            data-state="default"
            data-visible="false"
            data-pressed="false"
            aria-hidden="true"
            ref={cursorRef}
        >
            <svg viewBox="0 0 27 30" fill="none">
                <path
                    d="M20.0995 11.0797L3.72518 1.13204C2.28687 0.258253 0.478228 1.44326 0.704999 3.11083L3.28667 22.0953C3.58333 24.2768 7.33319 24.6415 8.3792 22.7043C9.5038 20.6215 10.8639 18.7382 12.43 17.7122C13.996 16.6861 16.2658 16.1911 18.6244 15.9918C20.8181 15.8063 21.9811 12.2227 20.0995 11.0797Z"
                    fill="currentColor"
                    stroke="#150734"
                    strokeWidth="1.5"
                />
            </svg>
            <span className="cursor-label" ref={labelRef}>
                you
            </span>
        </div>
    );
};

export default CustomCursor;
