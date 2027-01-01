'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MOTION = '(prefers-reduced-motion: no-preference)';

// How far along `path` (0 to 1) the point nearest to (x, y) lies.
const progressAt = (path: SVGPathElement, x: number, y: number) => {
    const length = path.getTotalLength();
    let best = 0;
    let bestDistance = Infinity;
    for (let i = 0; i <= 400; i++) {
        const point = path.getPointAtLength((length * i) / 400);
        const distance = (point.x - x) ** 2 + (point.y - y) ** 2;
        if (distance < bestDistance) {
            bestDistance = distance;
            best = i / 400;
        }
    }
    return { progress: best, distance: Math.sqrt(bestDistance) };
};

// Hero on wide screens: the commit graph draws itself with a tag riding its tip.
// Each dot pops as the line reaches it and brings one sticker in with it.
const heroGraph = () => {
    const graph = document.querySelector<SVGSVGElement>('.hero-graph');
    const main = graph?.querySelector<SVGPathElement>('.line-main');
    const branch = graph?.querySelector<SVGPathElement>('.line-branch');
    const head = graph?.querySelector<SVGGElement>('.hero-head');
    if (!graph || !main || !branch || !head) return;

    const DRAW = 5.2; // seconds for the main line
    const BRANCH = 1.6;
    const mainLength = main.getTotalLength();
    const branchLength = branch.getTotalLength();
    const state = { progress: 0, lift: 0 };

    const render = () => {
        const at = mainLength * state.progress;
        const point = main.getPointAtLength(at);
        const before = main.getPointAtLength(Math.max(at - 2, 0));
        const after = main.getPointAtLength(Math.min(at + 2, mainLength));
        const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
        main.style.strokeDashoffset = String(mainLength - at);
        head.setAttribute('transform', `translate(${point.x} ${point.y - state.lift}) rotate(${angle})`);
    };

    gsap.set(main, { strokeDasharray: mainLength });
    gsap.set(branch, { strokeDasharray: branchLength, strokeDashoffset: branchLength });
    gsap.set(head, { display: 'block' });
    gsap.set(graph, { opacity: 1 });
    render();

    const fork = branch.getPointAtLength(0);
    const forkTime = progressAt(main, fork.x, fork.y).progress * DRAW;

    const tl = gsap.timeline({ delay: 1 });
    tl.to(state, { progress: 1, duration: DRAW, ease: 'none', onUpdate: render });
    tl.to(state, { lift: 14, duration: 0.28, ease: 'power2.out', onUpdate: render });
    tl.to(branch, { strokeDashoffset: 0, duration: BRANCH, ease: 'none' }, forkTime);

    // when does the line reach each dot?
    const dots = gsap.utils.toArray<SVGCircleElement>('.hero-graph > circle').map((dot) => {
        const x = dot.cx.baseVal.value;
        const y = dot.cy.baseVal.value;
        const onMain = progressAt(main, x, y);
        const onBranch = progressAt(branch, x, y);
        const time =
            onMain.distance <= onBranch.distance
                ? onMain.progress * DRAW
                : forkTime + onBranch.progress * BRANCH;
        return { dot, time };
    });
    dots.sort((a, b) => a.time - b.time);

    const stickers = gsap.utils.toArray<HTMLElement>('.sticker');
    gsap.set(dots.map(({ dot }) => dot), { attr: { r: 0 } });
    gsap.set(stickers, { opacity: 0, scale: 0.5 });
    dots.forEach(({ dot, time }, i) => {
        tl.to(dot, { attr: { r: 11 }, duration: 0.4, ease: 'back.out(4)' }, time);
        const sticker = stickers[i];
        if (sticker) tl.to(sticker, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, time);
    });

    return () => {
        main.style.removeProperty('stroke-dashoffset');
        head.removeAttribute('transform');
    };
};

// About: the copy lifts away, the five tiles gather in a small row, then each one
// drops into its gap in the sentence while the lines wipe in.
const aboutStage = () => {
    const about = document.querySelector<HTMLElement>('.about');
    const stage = about?.querySelector<HTMLElement>('.about-stage');
    if (!about || !stage) return;
    about.dataset.motion = '';

    const tiles = about.querySelectorAll<HTMLElement>('.tiles > div');
    const lines = about.querySelectorAll<HTMLElement>('.about-statement span');
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: about,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
            invalidateOnRefresh: true,
        },
    });

    tl.to('.about-copy > *', { y: -60, opacity: 0, duration: 0.3, stagger: 0.05, ease: 'power1.in' });

    tiles.forEach((tile, i) => {
        const icon = tile.querySelector('svg');
        const slot = about.querySelector<HTMLElement>(`[data-icon="${i}"]`);
        if (!icon || !slot) return;

        // distance from the tile's centre to the row in the middle (inSlot = false) or to its gap
        const travel = (axis: 'x' | 'y', inSlot: boolean) => {
            const from = tile.getBoundingClientRect();
            const to = slot.getBoundingClientRect();
            const size = axis === 'x' ? 'width' : 'height';
            const middle =
                axis === 'x' ? innerWidth / 2 + (i - 2) * to.width * 1.15 : stage.clientHeight / 2;
            const target = inSlot
                ? to[axis] + to[size] / 2
                : stage.getBoundingClientRect()[axis] + middle;
            return target - from[axis] - from[size] / 2;
        };

        tl.to(
            icon,
            {
                x: () => travel('x', false),
                y: () => travel('y', false),
                scale: () => slot.getBoundingClientRect().width / tile.offsetWidth,
                duration: 0.45,
                ease: 'power2.inOut',
            },
            0.12 + 0.05 * i,
        );
        tl.to(
            icon,
            { x: () => travel('x', true), y: () => travel('y', true), duration: 0.5, ease: 'power1.inOut' },
            0.7 + [0.28, 0.09, 0.33, 0, 0.2][i],
        );
    });

    lines.forEach((line, i) => {
        tl.fromTo(
            line,
            { opacity: 0, clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
            { opacity: 1, clipPath: 'inset(0 0% 0 0%)', duration: 0.35, ease: 'power1.out' },
            1.12 + 0.2 * i,
        );
    });
    tl.to({}, { duration: 0.25 }); // hold the finished sentence for a moment

    return () => {
        delete about.dataset.motion;
    };
};

// Projects: every card sticks at the same height. While the next one slides over it, the card
// underneath shrinks and moves up, so the edges of the last few stay visible behind the front one.
const projectStack = (moving: boolean) => {
    const stack = document.querySelector<HTMLElement>('.work-stack');
    if (!stack) return;
    const items = gsap.utils.toArray<HTMLElement>('.work-stack > li');
    const cards = items.map((item) => item.firstElementChild as HTMLElement);
    const links = gsap.utils.toArray<HTMLAnchorElement>('.work-index a');
    const last = items.length - 1;
    const pinnedAt = () => parseFloat(getComputedStyle(items[0]).top);
    let front = -1;

    const render = (progress: number) => {
        const position = progress * last;
        if (moving) {
            const top = pinnedAt();
            cards.forEach((card, i) => {
                // each further card adds a smaller step, so the pile never leaves the screen
                const depth = 1 - 0.6 ** Math.max(position - i, 0);
                gsap.set(card, { y: -0.9 * top * depth, scale: 1 - 0.075 * depth });
            });
        }
        if (Math.round(position) === front) return;
        front = Math.round(position);
        links.forEach((link, i) => {
            if (i === front) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    };

    const trigger = ScrollTrigger.create({
        trigger: stack,
        start: () => `top ${pinnedAt()}px`,
        end: () => `+=${stack.offsetHeight - items[0].offsetHeight}`,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
    });

    const bringToFront = (i: number) =>
        window.scrollTo({
            top: trigger.start + ((trigger.end - trigger.start) * i) / last,
            behavior: moving ? 'smooth' : 'auto',
        });

    const onClick = (e: MouseEvent) => {
        const i = links.indexOf((e.target as Element).closest('a') as HTMLAnchorElement);
        if (i < 0) return;
        e.preventDefault();
        bringToFront(i);
    };
    // a card reached with the Tab key may lie under the front one
    const onFocus = (e: FocusEvent) => {
        const i = cards.indexOf(e.target as HTMLElement);
        if (i >= 0 && i !== front && cards[i].matches(':focus-visible')) bringToFront(i);
    };
    const index = document.querySelector<HTMLElement>('.work-index');
    index?.addEventListener('click', onClick);
    stack.addEventListener('focusin', onFocus);

    return () => {
        index?.removeEventListener('click', onClick);
        stack.removeEventListener('focusin', onFocus);
    };
};

const HomeMotion = () => {
    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(MOTION, () => {
            // portrait stage: the three pieces slide and spin in together
            const trust = { trigger: '.trust', start: 'top 75%', end: 'top 12%', scrub: 1 };
            gsap.from('.portrait', { scale: 0, rotate: -45, scrollTrigger: trust });
            gsap.from('.trust h2', { xPercent: -70, opacity: 0, scrollTrigger: trust });
            gsap.from('.trust .round-link', { xPercent: 60, opacity: 0, scrollTrigger: trust });

            // signpost: both arms swing open when it comes into view, and reset once it has left
            const summary = document.querySelector<HTMLElement>('.signpost summary');
            if (summary) {
                const swing = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'back.out(1.7)' } });
                swing.fromTo('.signpost > a .sign-arm', { rotationY: 0 }, { rotationY: -45 }, 0);
                swing.fromTo('.signpost summary .sign-arm', { rotationY: 0 }, { rotationY: 45 }, 0.1);
                ScrollTrigger.create({
                    trigger: summary,
                    start: 'top 65%',
                    end: () => `bottom+=${summary.clientHeight} 35%`,
                    onEnter: () => swing.play(),
                    onEnterBack: () => swing.play(),
                });
                ScrollTrigger.create({
                    trigger: summary,
                    start: 'top bottom',
                    end: () => `bottom+=${summary.clientHeight} top`,
                    onLeave: () => swing.pause(0),
                    onLeaveBack: () => swing.pause(0),
                });
            }

            // stack cards: the middle one drops in with a full turn, the outer two rise
            gsap.utils.toArray<HTMLElement>('.stack-card').forEach((card, i) => {
                const middle = i === 1;
                gsap.fromTo(
                    card,
                    {
                        yPercent: () =>
                            middle
                                ? innerWidth < 480 ? -30 : innerWidth < 1024 ? -40 : -50
                                : innerWidth < 1024 ? 0 : i === 0 ? 55 : 50,
                        rotationY: 0,
                        transformPerspective: 1600,
                    },
                    {
                        yPercent: 0,
                        rotationY: middle ? 360 : 0,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: card.closest('ol'),
                            start: 'top bottom',
                            end: 'top 46%',
                            scrub: 1.2,
                            invalidateOnRefresh: true,
                        },
                    },
                );
            });

            // the page grows when "How I work" opens, and whenever images arrive: measure again
            const refresh = () => ScrollTrigger.refresh();
            const details = document.querySelector('#process details');
            details?.addEventListener('toggle', refresh);
            const main = document.querySelector('main');
            const resize = new ResizeObserver(refresh);
            if (main) resize.observe(main);

            return () => {
                details?.removeEventListener('toggle', refresh);
                resize.disconnect();
            };
        });

        mm.add(`${MOTION} and (min-width: 768px)`, heroGraph);

        mm.add(`${MOTION} and (max-width: 767px)`, () => {
            gsap.fromTo(
                '.sticker',
                { opacity: 0, scale: 0 },
                { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', delay: 1, stagger: 0.12 },
            );
        });

        mm.add(`${MOTION} and (min-height: 540px)`, aboutStage);
        mm.add(`${MOTION} and (min-height: 540px)`, () => projectStack(true));
        mm.add('(prefers-reduced-motion: reduce) and (min-height: 540px)', () => projectStack(false));

        // stickers lean away from the pointer while the hero is on screen
        mm.add(`${MOTION} and (pointer: fine) and (min-width: 768px)`, () => {
            const movers = gsap.utils.toArray<HTMLElement>('.sticker').map((sticker, i) => {
                const duration = 0.25 + 0.09 * i;
                const xTo = gsap.quickTo(sticker, 'x', { duration, ease: 'power3.out' });
                const yTo = gsap.quickTo(sticker, 'y', { duration, ease: 'power3.out' });
                return (x: number, y: number) => {
                    xTo(x * (i % 2 ? 25 : -20));
                    yTo(y * (i % 2 ? -28 : 22));
                };
            });
            const onMove = (e: PointerEvent) => {
                if (scrollY >= innerHeight) return;
                movers.forEach((move) => move(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
            };
            window.addEventListener('pointermove', onMove, { passive: true });
            return () => window.removeEventListener('pointermove', onMove);
        });
    });

    return null;
};

export default HomeMotion;
