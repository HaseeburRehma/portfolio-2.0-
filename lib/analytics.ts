export const GTM_ID = 'GTM-PD3SKTNQ';
export const CONSENT_KEY = 'analytics-consent';

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (..._args: unknown[]) => void;
    }
}

// Does nothing until a visitor has agreed, because gtag only exists after that.
// Never pass names, emails or message text here.
export const track = (event: string, params: Record<string, string> = {}) =>
    window.gtag?.('event', event, params);
