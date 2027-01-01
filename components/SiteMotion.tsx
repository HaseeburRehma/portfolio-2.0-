'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Motion for the pieces that sit on every page.
const SiteMotion = () => {
    const pathname = usePathname();

    // The labels around the "project in mind" title pop in, then drift for good.
    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const labels = gsap.utils.toArray<HTMLElement>('.cta-labels div');
            gsap.from(labels, {
                scale: 0.5,
                opacity: 0,
                duration: 0.6,
                stagger: 0.16,
                ease: 'power2.out',
                scrollTrigger: { trigger: '.cta', start: 'top 66%' },
            });
            labels.forEach((label, i) => {
                gsap.to(label, {
                    y: 16,
                    x: i % 2 ? 12 : -12,
                    duration: 3 + i,
                    ease: 'sine.inOut',
                    repeat: -1,
                    yoyo: true,
                });
            });
        });
    });

    useEffect(() => {
        // a new page has a new height: measure again once it has rendered
        const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);

        // Browsers without scroll timelines get the same reveals, played once on entry.
        let observer: IntersectionObserver | undefined;
        if (!CSS.supports('animation-timeline: view()')) {
            document.documentElement.classList.add('no-vt');
            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add('in');
                        observer?.unobserve(entry.target);
                    });
                },
                { rootMargin: '0px 0px -10% 0px' },
            );
            document
                .querySelectorAll('.reveal:not(.in), .title-reveal:not(.in)')
                .forEach((el) => observer?.observe(el));
        }

        // the dock steps aside for the footer
        const dock = document.querySelector('.dock');
        const footer = document.querySelector('.footer-grid');
        const atFooter = new IntersectionObserver(([entry]) => {
            dock?.toggleAttribute('data-away', entry.isIntersecting);
        });
        if (footer) atFooter.observe(footer);

        return () => {
            window.clearTimeout(refresh);
            atFooter.disconnect();
            observer?.disconnect();
        };
    }, [pathname]);

    return null;
};

export default SiteMotion;
