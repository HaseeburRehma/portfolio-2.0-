import { MY_EXPERIENCE } from '@/lib/data';

const Experiences = () => {
    return (
        <section className="xp wave-bottom" id="my-experience" aria-labelledby="xp-title">
            <h2 id="xp-title" className="display title-reveal">
                Where I&apos;ve worked
            </h2>

            <div>
                {MY_EXPERIENCE.map((item) => (
                    <div key={item.title} className="xp-row">
                        <p className="xp-date">{item.duration}</p>
                        <div>
                            {/* the word joiner keeps "Front-end" on one line */}
                            <p className="xp-title display">{item.title.replace('-', '-\u2060')}</p>
                            <p className="xp-note">{item.note}</p>
                        </div>
                        <p className="xp-company">{item.company}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experiences;
