// One drawing per tile, on a 100 x 100 grid: database, lock, bolt, phone, check.
const TILES = [
    <path
        key="db"
        d="M50 20c-15 0-26 4-26 10v40c0 6 11 10 26 10s26-4 26-10V30c0-6-11-10-26-10Zm0 6c12 0 19 3 19 4s-7 4-19 4-19-3-19-4 7-4 19-4Zm-19 13c5 2 11 3 19 3s14-1 19-3v10c0 1-7 4-19 4s-19-3-19-4Zm0 19c5 2 11 3 19 3s14-1 19-3v11c0 1-7 4-19 4s-19-3-19-4Z"
    />,
    <path
        key="lock"
        fillRule="evenodd"
        d="M50 18c-11 0-19 8-19 19v7h-3a4 4 0 0 0-4 4v28a4 4 0 0 0 4 4h44a4 4 0 0 0 4-4V48a4 4 0 0 0-4-4h-3v-7c0-11-8-19-19-19Zm-10 26v-7a10 10 0 0 1 20 0v7Zm10 9a6 6 0 0 1 3 11v7h-6v-7a6 6 0 0 1 3-11Z"
    />,
    <path key="bolt" d="M58 12 26 56h20l-6 32 34-46H54Z" />,
    <path
        key="phone"
        fillRule="evenodd"
        d="M36 14h28a7 7 0 0 1 7 7v58a7 7 0 0 1-7 7H36a7 7 0 0 1-7-7V21a7 7 0 0 1 7-7Zm1 12v44h26V26Zm9 49v4h8v-4Z"
    />,
    <path key="check" d="M42 72 20 50l8-8 14 14 30-30 8 8Z" />,
];

const AboutMe = () => {
    return (
        <section className="about" id="about-me" aria-labelledby="about-title">
            <div className="about-stage">
                <div className="about-copy">
                    <p>About me</p>
                    <h2 id="about-title" className="display">
                        I care about the database as much as the interface.
                    </h2>
                    <div>
                        <p>
                            I&apos;m Haseeb, a full-stack developer from Islamabad. Since 2024
                            I&apos;ve built web and mobile apps for clients in Germany and the
                            United States.
                        </p>
                        <p>
                            I own a product from the first schema to the store release, and I
                            review every change before it ships.
                        </p>
                    </div>
                </div>

                <div className="tiles" aria-hidden="true">
                    {TILES.map((icon, i) => (
                        <div key={i}>
                            <svg viewBox="0 0 100 100">{icon}</svg>
                        </div>
                    ))}
                </div>

                <p className="about-statement">
                    <span>
                        Design the schema <i data-icon="0"></i> first.
                    </span>{' '}
                    <span>
                        Keep customer data <i data-icon="1"></i> apart.
                    </span>{' '}
                    <span>
                        Make slow pages <i data-icon="2"></i> fast.
                    </span>{' '}
                    <span>
                        Ship <i data-icon="3"></i> and test <i data-icon="4"></i> every change.
                    </span>
                </p>
            </div>
        </section>
    );
};

export default AboutMe;
