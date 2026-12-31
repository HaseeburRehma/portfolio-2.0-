import AboutMe from './_components/AboutMe';
import Banner from './_components/Banner';
import Experiences from './_components/Experiences';
import Faq from './_components/Faq';
import HomeMotion from './_components/HomeMotion';
import ProjectList from './_components/ProjectList';
import Signpost from './_components/Signpost';
import Skills from './_components/Skills';
import Trust from './_components/Trust';

export default function Home() {
    return (
        <>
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
