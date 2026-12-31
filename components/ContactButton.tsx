'use client';
import { ReactNode } from 'react';
import { openContact } from '@/lib/contact';

interface Props {
    children: ReactNode;
    className?: string;
    need?: string;
}

const ContactButton = ({ children, className, need }: Props) => (
    <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => openContact(need)}
    >
        {children}
    </button>
);

export default ContactButton;
