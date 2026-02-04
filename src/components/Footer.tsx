import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.social}>
                    {/* Fictional Social Links */}
                    <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
                    <a href="#" target="_blank" rel="noopener noreferrer">X</a>
                    <a href="#" target="_blank" rel="noopener noreferrer">YouTube</a>
                </div>
                <p className={styles.copyright}>&copy; {new Date().getFullYear()} mio. All Rights Reserved.</p>
            </div>
        </footer>
    );
}
