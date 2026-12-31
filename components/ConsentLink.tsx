'use client';

const ConsentLink = () => (
    <button type="button" onClick={() => window.dispatchEvent(new Event('open-consent'))}>
        Cookie choice
    </button>
);

export default ConsentLink;
