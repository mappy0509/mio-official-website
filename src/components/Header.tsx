'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">mio</Link>
                </div>

                {/* Desktop Nav */}
                <nav className={`${styles.nav} ${styles.desktopNav}`}>
                    <ul>
                        <li><Link href="/news">ニュース</Link></li>
                        <li><Link href="/discography">ディスコグラフィ</Link></li>
                        <li><Link href="/history">ヒストリー</Link></li>
                    </ul>
                </nav>

                {/* Hamburger Button */}
                <button
                    className={`${styles.hamburger} ${isOpen ? styles.open : ''}`}
                    onClick={toggleMenu}
                    aria-label="Menu"
                >
                    <span className={styles.line}></span>
                    <span className={styles.line}></span>
                    <span className={styles.line}></span>
                </button>

                {/* Mobile Nav Overlay */}
                <nav className={`${styles.mobileNav} ${isOpen ? styles.navOpen : ''}`}>
                    <ul>
                        <li><Link href="/news" onClick={toggleMenu}>ニュース</Link></li>
                        <li><Link href="/discography" onClick={toggleMenu}>ディスコグラフィ</Link></li>
                        <li><Link href="/history" onClick={toggleMenu}>ヒストリー</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
