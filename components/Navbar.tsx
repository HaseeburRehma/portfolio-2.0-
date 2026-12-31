'use client';
import { CSSProperties, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLenis } from 'lenis/react';
import { openContact } from '@/lib/contact';
import ContactButton from './ContactButton';
import { ArrowUpRight } from './icons';

const MENU_LINKS = [
    { name: 'About', url: '/#about-me' },
    { name: 'Stack', url: '/#my-stack' },
    { name: 'Experience', url: '/#my-experience' },
    { name: 'Projects', url: '/#selected-projects' },
];

const order = (i: number) => ({ '--i': i }) as CSSProperties;

const Navbar = () => {
    const menuRef = useRef<HTMLDialogElement>(null);
    const lenis = useLenis();

    const openMenu = useCallback(() => {
        menuRef.current?.showModal();
        menuRef.current?.focus(); // keep focus inside, without ringing the first link
        lenis?.stop();
    }, [lenis]);

    const closeMenu = useCallback(() => menuRef.current?.close(), []);

    // Esc, the close button and a click outside all end here, so scrolling always comes back.
    useEffect(() => {
        const menu = menuRef.current;
        if (!menu) return;
        const onClose = () => lenis?.start();
        menu.addEventListener('close', onClose);
        return () => menu.removeEventListener('close', onClose);
    }, [lenis]);

    return (
        <>
            <header className="site-header">
                <nav aria-label="Main">
                    <button
                        type="button"
                        aria-label="Open menu"
                        aria-haspopup="dialog"
                        onClick={openMenu}
                    >
                        <span className="menu-grid" aria-hidden="true">
                            <i></i>
                            <i></i>
                            <i></i>
                            <i></i>
                        </span>
                    </button>
                    <Link href="/" className="nav-brand" aria-label="Haseeb Ur Rehman, home">
                        <i aria-hidden="true">H</i>
                        <span>
                            Haseeb
                            <br />
                            Ur Rehman
                        </span>
                    </Link>
                    {MENU_LINKS.map((link) => (
                        <Link href={link.url} key={link.name}>
                            <span className="nav-roll">
                                <span>
                                    {link.name}
                                    <span aria-hidden="true">{link.name}</span>
                                </span>
                            </span>
                        </Link>
                    ))}
                </nav>
                <ContactButton className="pill-link">contact</ContactButton>
            </header>

            <nav aria-label="Quick navigation" className="dock">
                <button type="button" aria-haspopup="dialog" onClick={openMenu}>
                    Open <strong>Menu</strong>
                </button>
                <ContactButton className="pill-link">
                    <span>hire me</span>
                </ContactButton>
                <Link href="/#selected-projects">
                    View <strong>Projects</strong>
                </Link>
            </nav>

            <dialog
                id="site-menu"
                ref={menuRef}
                aria-label="Site menu"
                tabIndex={-1}
                data-lenis-prevent
                onClick={(e) => {
                    if (e.target === menuRef.current) closeMenu();
                }}
            >
                <div className="menu-track">
                    <Link className="menu-side" href="/#selected-projects" onClick={closeMenu}>
                        <span>
                            <b aria-hidden="true">
                                <ArrowUpRight style={{ rotate: '-90deg' }} />
                            </b>
                            View projects
                        </span>
                    </Link>

                    <nav aria-label="Explore">
                        <div className="menu-main">
                            <Link href="/" onClick={closeMenu}>
                                home
                            </Link>
                            {MENU_LINKS.map((link, i) => (
                                <Link
                                    href={link.url}
                                    key={link.name}
                                    onClick={closeMenu}
                                    className={link.name === 'Projects' ? 'phone-only' : undefined}
                                    style={order(i + 1)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link href="/#faq" onClick={closeMenu} className="phone-only" style={order(5)}>
                                questions
                            </Link>
                            <button
                                type="button"
                                style={order(6)}
                                onClick={() => {
                                    closeMenu();
                                    openContact();
                                }}
                            >
                                contact me
                            </button>
                        </div>
                        <button type="button" className="close-menu" onClick={closeMenu} style={order(7)}>
                            close <span aria-hidden="true">✕</span>
                        </button>
                    </nav>

                    <Link className="menu-side" href="/#faq" onClick={closeMenu}>
                        <span>
                            <b aria-hidden="true">
                                <ArrowUpRight style={{ rotate: '90deg' }} />
                            </b>
                            View questions
                        </span>
                    </Link>
                </div>
            </dialog>
        </>
    );
};

export default Navbar;
