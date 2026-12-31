'use client';
import { useEffect, useState } from 'react';
import { CONSENT_KEY, GTM_ID } from '@/lib/analytics';

const load = () => {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer ?? [];
    // Google's tag reads the arguments object itself, so this cannot be an arrow function
    window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
    };
    // statistics yes, advertising no
    window.gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
    });
    window.gtag('js', new Date());

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
};

const read = () => {
    try {
        return localStorage.getItem(CONSENT_KEY);
    } catch {
        return 'no'; // storage blocked: treat as a no
    }
};

// Visitor statistics. Nothing is loaded from Google until someone says yes.
const Analytics = () => {
    const [asking, setAsking] = useState(false);

    useEffect(() => {
        const choice = read();
        if (choice === 'yes') load();
        else if (choice === null) setAsking(true);

        const reopen = () => setAsking(true);
        window.addEventListener('open-consent', reopen);
        return () => window.removeEventListener('open-consent', reopen);
    }, []);

    const answer = (choice: 'yes' | 'no') => {
        const loaded = Boolean(window.gtag);
        try {
            localStorage.setItem(CONSENT_KEY, choice);
        } catch {}
        setAsking(false);
        if (choice === 'yes') load();
        else if (loaded) window.location.reload(); // taking a yes back unloads the tag
    };

    if (!asking) return null;

    return (
        <div className="consent" role="region" aria-label="Visitor statistics">
            <p>Can I count your visit with Google Analytics?</p>
            <div>
                <button type="button" onClick={() => answer('no')}>
                    No
                </button>
                <button type="button" onClick={() => answer('yes')}>
                    Yes
                </button>
            </div>
        </div>
    );
};

export default Analytics;
