import { Flower } from '@/components/icons';

// Three coloured bands cover the screen between pages and slide away on arrival.
// The slide-away is plain CSS, so it also runs on the first load without waiting for scripts.
export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <>
            <div className="curtain" data-phase="reveal" aria-hidden="true">
                <div className="curtain-bands">
                    {[0, 1, 2].map((band) => (
                        <div className="curtain-band" key={band}>
                            <div className="curtain-type">
                                {Array.from({ length: 6 }, (_, i) => (
                                    <span key={i}>
                                        Haseeb
                                        <Flower fill="currentColor" />
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {children}
        </>
    );
}
