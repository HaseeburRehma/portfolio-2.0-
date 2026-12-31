'use client';
import { FormEvent, useEffect, useId, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { GENERAL_INFO } from '@/lib/data';
import { track } from '@/lib/analytics';
import { NEEDS } from '@/lib/contact';
import { ArrowUpRight } from './icons';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const ContactDialog = () => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const openedAt = useRef(0);
    const lenis = useLenis();
    const id = useId();
    const [status, setStatus] = useState<Status>('idle');
    const [need, setNeed] = useState(NEEDS[0]);
    const [sentTo, setSentTo] = useState({ name: '', email: '' });
    const [mailto, setMailto] = useState('');

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const open = (e: Event) => {
            const wanted = (e as CustomEvent<string | undefined>).detail;
            if (wanted && NEEDS.includes(wanted)) setNeed(wanted);
            setStatus((current) => (current === 'sent' ? 'idle' : current));
            openedAt.current = Date.now();
            if (!dialog.open) dialog.showModal();
            dialog.focus(); // keep focus inside, without ringing the close button
            lenis?.stop();
        };
        const onClose = () => lenis?.start();

        window.addEventListener('open-contact', open);
        dialog.addEventListener('close', onClose);
        return () => {
            window.removeEventListener('open-contact', open);
            dialog.removeEventListener('close', onClose);
        };
    }, [lenis]);

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
        setStatus('sending');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt.current }),
            });
            if (!res.ok) throw new Error(String(res.status));
            setSentTo({ name: data.name, email: data.email });
            setStatus('sent');
            track('generate_lead', { need: data.need });
            form.reset();
        } catch {
            // Keep what they wrote: offer the same message through their own mail app.
            const subject = encodeURIComponent(`${data.need} from ${data.name}`);
            const text = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
            setMailto(`mailto:${GENERAL_INFO.email}?subject=${subject}&body=${text}`);
            setStatus('failed');
        }
    };

    return (
        <dialog
            id="contact-modal"
            ref={dialogRef}
            aria-labelledby={`${id}-title`}
            tabIndex={-1}
            data-lenis-prevent
            onClick={(e) => {
                if (e.target === dialogRef.current) dialogRef.current.close();
            }}
        >
            <div className="contact-sheet">
                <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
                    ✕
                </button>
                <h2 id={`${id}-title`} className="display">
                    Let&apos;s build it
                </h2>

                {status === 'sent' ? (
                    <div role="status" aria-live="polite" className="contact-done">
                        <span aria-hidden="true">✓</span>
                        <p>Thanks, {sentTo.name}.</p>
                        <p>I&apos;ll reply to {sentTo.email}.</p>
                    </div>
                ) : (
                    <form onSubmit={onSubmit}>
                        <div aria-hidden="true" className="sr-trap">
                            <label>
                                Leave this empty
                                <input type="text" name="company_site" tabIndex={-1} autoComplete="off" />
                            </label>
                        </div>

                        <div className="contact-grid">
                            <div>
                                <label htmlFor={`${id}-name`}>Your name</label>
                                <input
                                    id={`${id}-name`}
                                    className="field"
                                    name="name"
                                    type="text"
                                    required
                                    maxLength={80}
                                    autoComplete="name"
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor={`${id}-email`}>Email</label>
                                <input
                                    id={`${id}-email`}
                                    className="field"
                                    name="email"
                                    type="email"
                                    required
                                    maxLength={120}
                                    autoComplete="email"
                                    inputMode="email"
                                    spellCheck={false}
                                    placeholder="jane@company.com"
                                />
                            </div>
                            <div>
                                <label htmlFor={`${id}-need`}>What you need</label>
                                <select
                                    id={`${id}-need`}
                                    className="field"
                                    name="need"
                                    value={need}
                                    onChange={(e) => setNeed(e.target.value)}
                                >
                                    {NEEDS.map((option) => (
                                        <option key={option}>{option}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <label htmlFor={`${id}-message`} className="mt-4">
                            About the project
                        </label>
                        <textarea
                            id={`${id}-message`}
                            className="field"
                            name="message"
                            required
                            minLength={10}
                            maxLength={4000}
                            data-lenis-prevent
                            placeholder="What should it do, and by when?"
                        />

                        <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending…' : 'Send message'}
                            {status !== 'sending' && <ArrowUpRight />}
                        </button>

                        <div role="status" aria-live="polite">
                            {status === 'failed' && (
                                <p className="contact-note">
                                    That did not send. <a href={mailto}>Send it by email</a>{' '}
                                    instead, your text is filled in.
                                </p>
                            )}
                        </div>
                        <p className="contact-note">
                            Used only to reply to you.
                        </p>
                    </form>
                )}
            </div>
        </dialog>
    );
};

export default ContactDialog;
