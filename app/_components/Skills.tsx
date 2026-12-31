import { Flower } from '@/components/icons';
import { MY_STACK } from '@/lib/data';

const CARDS = [
    {
        title: 'Web front ends',
        text: 'Figma to Next.js and React, typed and animated.',
        proof: 'Phone first. Fast first load.',
        groups: ['frontend'],
    },
    {
        title: 'Mobile apps',
        text: 'React Native and Expo, from first screen to store listing.',
        proof: 'Four apps live on both stores.',
        groups: ['mobile'],
    },
    {
        title: 'Back ends and data',
        text: 'Node.js APIs on PostgreSQL, each customer’s data kept apart.',
        proof: 'Queries measured before they ship.',
        groups: ['backend', 'database'],
    },
];

const Skills = () => {
    return (
        <section className="stack" id="my-stack" aria-labelledby="stack-title">
            <h2 id="stack-title" className="display title-reveal">
                What I<br />
                build with
            </h2>

            <ol className="stack-cards">
                {CARDS.map((card) => (
                    <li key={card.title}>
                        <div className="stack-card">
                            <h3>{card.title}</h3>
                            <p>{card.text}</p>
                            <strong>{card.proof}</strong>
                            <Flower className="flower" />
                            <ul className="chips">
                                {card.groups
                                    .flatMap((group) => MY_STACK[group])
                                    .map((item) => (
                                        <li key={item.name}>{item.name}</li>
                                    ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ol>

            <ul className="stack-tools">
                <li>Every day:</li>
                {MY_STACK.tools.map((item) => (
                    <li key={item.name}>
                        {item.name} <span aria-hidden="true">✦</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Skills;
