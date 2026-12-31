import { MY_EXPERIENCE } from '@/lib/data';

const Experiences = () => {
    return (
        <section className="xp wave-bottom" id="my-experience" aria-labelledby="xp-title">
            <h2 id="xp-title" className="display title-reveal">
                Where I&apos;ve
                <br />
                worked
            </h2>

            <div>
                {MY_EXPERIENCE.map((item) => (
                    <div key={item.title} className="xp-row">
                        <p className="xp-date">{item.duration}</p>
                        <p className="xp-title display">{item.title}</p>
                        <p className="xp-company">{item.company}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experiences;
