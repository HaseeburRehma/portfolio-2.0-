import { PROJECTS, toneOf } from '@/lib/data';
import Project from './Project';

// A pinned index on the left, and a stack of cards on the right: each card stops at the
// same height and the next one slides over it (see projectStack in HomeMotion).
const ProjectList = () => {
    return (
        <section className="work" id="selected-projects" aria-labelledby="work-title">
            <div className="work-side">
                <h2 id="work-title" className="display">
                    Selected
                    <br />
                    projects
                </h2>

                <ol className="work-index">
                    {PROJECTS.map((project) => (
                        <li key={project.slug}>
                            <a href={`#work-${project.slug}`}>{project.title}</a>
                        </li>
                    ))}
                </ol>
            </div>

            <ol className="work-stack">
                {PROJECTS.map((project, index) => (
                    <li key={project.slug} id={`work-${project.slug}`}>
                        <Project index={index} project={project} tone={toneOf(index)} />
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default ProjectList;
