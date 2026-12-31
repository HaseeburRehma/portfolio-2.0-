import Image from 'next/image';
import { ArrowUpRight } from '@/components/icons';

// Portrait between a question and the way to the projects.
const Trust = () => {
    return (
        <section className="trust" aria-labelledby="trust-title">
            <h2 id="trust-title">
                Got a product to <mark>ship</mark>?
            </h2>
            <div className="portrait">
                <div>
                    <div>
                        <Image
                            src="/haseeb-portrait.webp"
                            alt="Haseeb Ur Rehman"
                            fill
                            sizes="(max-width: 767px) 60vw, 28vw"
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </div>
            <a href="#selected-projects" className="round-link">
                <span>see projects</span>
                <b aria-hidden="true">
                    <ArrowUpRight />
                </b>
            </a>
        </section>
    );
};

export default Trust;
