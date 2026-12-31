import { PROJECTS } from '@/lib/data';
import Project from './Project';

// Card colours, in the order they repeat down the grid.
const TONES = ['acid', 'candy', 'ultra', 'cobalt', 'sun', 'tang'];

// One wide card, then two pairs, and so on. A last card without a partner goes wide too.
const isWide = (index: number) =>
    index % 5 === 0 || (index === PROJECTS.length - 1 && [1, 3].includes(index % 5));

const ProjectList = () => {
    return (
        <section className="work" id="selected-projects" aria-labelledby="work-title">
            <h2 id="work-title" className="display title-reveal">
                Selected
                <br />
                projects
            </h2>

            <ol className="work-grid">
                {PROJECTS.map((project, index) => (
                    <li key={project.slug} className={isWide(index) ? 'is-wide' : undefined}>
                        <Project index={index} project={project} tone={TONES[index % TONES.length]} />
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default ProjectList;
