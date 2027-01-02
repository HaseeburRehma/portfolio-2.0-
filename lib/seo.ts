import { GENERAL_INFO, MY_EXPERIENCE, MY_STACK, PROJECTS, QUESTIONS, SOCIAL_LINKS } from './data';
import { IProject } from '@/types';

// Project texts carry a little HTML; search results need plain text.
export const plainText = (html: string) =>
    html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export const shorten = (text: string, max = 158) => {
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

const person = {
    '@type': 'Person',
    '@id': `${GENERAL_INFO.siteUrl}/#person`,
    name: GENERAL_INFO.name,
    url: GENERAL_INFO.siteUrl,
    image: `${GENERAL_INFO.siteUrl}/haseeb-portrait.webp`,
    jobTitle: GENERAL_INFO.role,
    description:
        'Full-stack developer in Islamabad, Pakistan. Builds websites, web apps and mobile apps with Next.js, React Native, Node.js and PostgreSQL.',
    worksFor: { '@type': 'Organization', name: MY_EXPERIENCE[0].company },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Institute of Space Technology, Islamabad' },
    email: `mailto:${GENERAL_INFO.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
    sameAs: SOCIAL_LINKS.filter((link) => link.name !== 'Old Version').map((link) => link.url),
    knowsAbout: Object.values(MY_STACK).flatMap((group) => group.map((item) => item.name)),
};

// Tells search engines who the site is about.
export const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        person,
        {
            '@type': 'WebSite',
            '@id': `${GENERAL_INFO.siteUrl}/#website`,
            url: GENERAL_INFO.siteUrl,
            name: `${GENERAL_INFO.name}, ${GENERAL_INFO.role}`,
            inLanguage: 'en',
            publisher: { '@id': person['@id'] },
        },
        {
            '@type': 'ProfilePage',
            '@id': `${GENERAL_INFO.siteUrl}/#profile`,
            url: GENERAL_INFO.siteUrl,
            dateModified: GENERAL_INFO.updated,
            mainEntity: { '@id': person['@id'] },
        },
        {
            '@type': 'ItemList',
            '@id': `${GENERAL_INFO.siteUrl}/#projects`,
            name: `Projects by ${GENERAL_INFO.name}`,
            itemListElement: PROJECTS.map((project, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: project.title,
                url: `${GENERAL_INFO.siteUrl}/projects/${project.slug}`,
            })),
        },
        {
            '@type': 'FAQPage',
            '@id': `${GENERAL_INFO.siteUrl}/#faq`,
            mainEntity: QUESTIONS.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
        },
    ],
};

// One project page: the work, who made it, and where it sits in the site.
export const projectSchema = (project: IProject) => {
    const url = `${GENERAL_INFO.siteUrl}/projects/${project.slug}`;
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': project.sourceCode ? 'SoftwareSourceCode' : 'CreativeWork',
                '@id': `${url}#work`,
                name: project.title,
                url,
                description: plainText(project.description),
                dateCreated: String(project.year),
                keywords: project.techStack.join(', '),
                image: `${GENERAL_INFO.siteUrl}${project.thumbnail}`,
                author: {
                    '@id': person['@id'],
                    '@type': 'Person',
                    name: GENERAL_INFO.name,
                    url: GENERAL_INFO.siteUrl,
                },
                ...(project.sourceCode ? { codeRepository: project.sourceCode } : {}),
                ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: GENERAL_INFO.siteUrl },
                    { '@type': 'ListItem', position: 2, name: project.title, item: url },
                ],
            },
        ],
    };
};
