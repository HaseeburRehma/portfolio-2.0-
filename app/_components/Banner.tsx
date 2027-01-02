import type { CSSProperties } from 'react';

const STICKERS = [
    { text: 'Next.js', burst: true },
    { text: 'React Native' },
    { text: 'PostgreSQL' },
    { text: '4 apps in both stores', burst: true },
    { text: '15+ projects shipped', burst: true },
    { text: 'Row-level security' },
];

// Commit dots on the two lines of the graph (viewBox units). HomeMotion pops each one
// as the line reaches it, and brings a sticker in with it.
const NODES = [
    [150, 70],
    [340, 166],
    [520, 262],
    [560, 146],
    [740, 262],
    [840, 30],
    [1000, 262],
    [1130, 120],
    [1300, 262],
];

const order = (i: number) => ({ '--i': i }) as CSSProperties;

const Banner = () => {
    return (
        <section className="hero wave-bottom" id="banner" aria-labelledby="hero-title">
            <div className="hero-stage">
                <h1 id="hero-title" className="hero-title" aria-label="I build products people use every day.">
                    <span className="hero-line" aria-hidden="true">
                        <span style={order(0)}>
                            I build <b className="font-normal">products</b>
                        </span>
                    </span>
                    <span className="hero-line" aria-hidden="true">
                        <span style={order(1)}>
                            people use <b className="font-normal">every day.</b>
                        </span>
                    </span>
                </h1>

                {/* a commit graph drawn over the headline: main line, and a branch that merges back */}
                <svg className="hero-graph" viewBox="0 0 1440 314" aria-hidden="true">
                    <path
                        className="line-main"
                        d="M-20 70H300q40 0 40 40v112q0 40 40 40H1480"
                    />
                    <path
                        className="line-branch"
                        d="M520 262q40 0 40-40V70q0-40 40-40h490q40 0 40 40v152q0 40 40 40"
                    />
                    {NODES.map(([cx, cy], i) => (
                        <circle key={i} cx={cx} cy={cy} r="11" />
                    ))}
                    {/* the tip that travels along the main line while it is drawn */}
                    <g className="hero-head">
                        <path d="M-16-13H6l13 13L6 13h-22Z" />
                        <circle cx="4" cy="0" r="3.5" />
                    </g>
                </svg>

                <div className="hero-stickers" aria-label="What I work with">
                    {STICKERS.map((sticker) => (
                        <span
                            key={sticker.text}
                            className={sticker.burst ? 'sticker sticker--burst' : 'sticker'}
                        >
                            {sticker.text}
                        </span>
                    ))}
                </div>
            </div>

            <div className="hero-foot">
                <p>
                    I&apos;m Haseeb Ur Rehman, a full-stack developer. I take web and mobile products from the
                    first schema to the App Store.
                </p>
                <p className="hero-status">Open to remote work</p>
            </div>
        </section>
    );
};

export default Banner;
