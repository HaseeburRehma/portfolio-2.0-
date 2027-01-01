import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import ConsentLink from './ConsentLink';
import ContactButton from './ContactButton';
import Planner from './Planner';
import { ArrowUpRight, Flower } from './icons';

const LABELS = ['Next.js and React', 'React Native', 'PostgreSQL', 'Row-level security', 'Tested changes'];

const NAV = [
    { name: 'About', url: '/#about-me' },
    { name: 'Stack', url: '/#my-stack' },
    { name: 'Experience', url: '/#my-experience' },
    { name: 'Projects', url: '/#selected-projects' },
    { name: 'Questions', url: '/#faq' },
];

const url = (name: string) => SOCIAL_LINKS.find((link) => link.name === name)?.url;

const Footer = () => {
    return (
        <>
            <section className="cta wave-bottom" id="contact" aria-labelledby="cta-title">
                <h2 id="cta-title" className="display title-reveal">
                    Have a project
                    <br />
                    in mind?
                </h2>
                <div className="cta-labels" aria-hidden="true">
                    {LABELS.map((label) => (
                        <div key={label}>
                            <strong>{label}</strong>
                            <span>✦</span>
                        </div>
                    ))}
                </div>
                <ContactButton className="round-link">
                    <span>start a project</span>
                    <b aria-hidden="true">
                        <ArrowUpRight />
                    </b>
                </ContactButton>
                <a href={`mailto:${GENERAL_INFO.email}`} className="cta-mail">
                    {GENERAL_INFO.email}
                </a>
            </section>

            <Planner />

            <footer className="site-footer">
                <div className="marquee" aria-hidden="true">
                    <div className="marquee-track">
                        {Array.from({ length: 6 }, (_, i) => (
                            <span key={i}>
                                Haseeb Ur Rehman
                                <Flower />
                            </span>
                        ))}
                    </div>
                </div>

                <div className="footer-grid">
                    <div>
                        <p className="footer-lead">Full-stack developer in Islamabad. Web and mobile, end to end.</p>
                        <a href={`mailto:${GENERAL_INFO.email}`} className="footer-mail">
                            {GENERAL_INFO.email}
                        </a>
                        <div className="footer-social">
                            <a href={url('github')} target="_blank" rel="noreferrer">
                                <Github size={18} /> GitHub
                            </a>
                            <a href={url('linkedin')} target="_blank" rel="noreferrer">
                                <Linkedin size={18} /> LinkedIn
                            </a>
                        </div>
                    </div>
                    <nav aria-label="Footer" className="footer-nav display">
                        {NAV.map((link) => (
                            <Link href={link.url} key={link.name}>
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="footer-base">
                    <span>© {new Date().getFullYear()} Haseeb Ur Rehman</span>
                    <ConsentLink />
                    <span>Islamabad, Pakistan</span>
                </div>
            </footer>
        </>
    );
};

export default Footer;
