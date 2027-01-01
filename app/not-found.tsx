import TransitionLink from '@/components/TransitionLink';
import { ArrowUpRight } from '@/components/icons';

const NotFound = () => {
    return (
        <section className="lost wave-bottom" aria-labelledby="lost-title">
            <p className="display" aria-hidden="true">
                404
            </p>
            <h1 id="lost-title">This page does not exist.</h1>
            <TransitionLink href="/" className="round-link">
                <span>back to the start</span>
                <b aria-hidden="true">
                    <ArrowUpRight />
                </b>
            </TransitionLink>
        </section>
    );
};

export default NotFound;
