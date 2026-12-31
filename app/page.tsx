import AboutMe from './_components/AboutMe';
import Banner from './_components/Banner';
import Experiences from './_components/Experiences';
import Faq from './_components/Faq';
import HomeMotion from './_components/HomeMotion';
import ProjectList from './_components/ProjectList';
import Signpost from './_components/Signpost';
import Skills from './_components/Skills';
import Trust from './_components/Trust';
import JsonLd from '@/components/JsonLd';
import { homeSchema } from '@/lib/seo';

export default function Home() {
    return (
        <>
            <JsonLd data={homeSchema} />
            <Banner />
            <AboutMe />
            <Trust />
            <Skills />
            <Signpost />
            <Experiences />
            <ProjectList />
            <Faq />
            <HomeMotion />
        </>
    );
}
