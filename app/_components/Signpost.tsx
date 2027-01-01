const STEPS = [
    {
        title: 'Schema first',
        text: 'Tables, relations and row-level security come before any screen.',
        proof: 'Data first, screens second.',
    },
    {
        title: 'Build and test',
        text: 'API and screens built together, with tests on every change.',
        proof: 'I review every change.',
    },
    {
        title: 'Release',
        text: 'Live on the web, the App Store and Google Play.',
        proof: 'Schema to store.',
    },
];

// Two road signs: one opens how I work, the other points to the projects.
const Signpost = () => {
    return (
        <section id="process" aria-label="How I work">
            <div className="signpost">
                <details>
                    <summary>
                        <span className="sign-arm">
                            <span className="sign-face">
                                <span className="show-process">How I work</span>
                                <span className="hide-process">Close it</span>
                            </span>
                            <span className="sign-star" aria-hidden="true"></span>
                        </span>
                    </summary>
                    <div className="steps">
                        {STEPS.map((step, i) => (
                            <article key={step.title}>
                                <h3>
                                    <span>{i + 1}</span>
                                    {step.title}
                                </h3>
                                <p>{step.text}</p>
                                <strong>{step.proof}</strong>
                            </article>
                        ))}
                    </div>
                </details>
                <a href="#selected-projects">
                    <span className="sign-arm">
                        <span className="sign-face">View projects</span>
                    </span>
                </a>
            </div>
        </section>
    );
};

export default Signpost;
