import { artistProfile } from '@/data/content';
import FadeIn from '@/components/FadeIn';
import styles from './page.module.css';

export default function History() {
    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <FadeIn>
                    <h1 className={styles.pageTitle}>Profile & History</h1>
                </FadeIn>

                <section className={styles.profileSection}>
                    <FadeIn delay={0.2}>
                        <div className={styles.name}>{artistProfile.name}</div>
                        <div className={styles.role}>{artistProfile.role}</div>
                        <p className={styles.description}>{artistProfile.description}</p>
                        <ul className={styles.details}>
                            {artistProfile.details.map((detail, i) => (
                                <li key={i}>{detail}</li>
                            ))}
                        </ul>
                    </FadeIn>
                </section>

                <section className={styles.historySection}>
                    <FadeIn delay={0.4}>
                        <h2 className={styles.sectionTitle}>Activity History</h2>
                        <div className={styles.timeline}>
                            {/* Static timeline for now */}
                            <div className={styles.event}>
                                <span className={styles.year}>2024.04</span>
                                <span className={styles.text}>1stシングル『Blue Hour』でデビュー</span>
                            </div>
                            <div className={styles.event}>
                                <span className={styles.year}>2024.08</span>
                                <span className={styles.text}>下北沢にて初ソロライブ『Nostalgic Night』開催</span>
                            </div>
                            <div className={styles.event}>
                                <span className={styles.year}>2024.11</span>
                                <span className={styles.text}>1stミニアルバム『Reminiscence』リリース</span>
                            </div>
                            <div className={styles.event}>
                                <span className={styles.year}>2025.02</span>
                                <span className={styles.text}>2ndシングル『Letter』リリース</span>
                            </div>
                        </div>
                    </FadeIn>
                </section>
            </div>
        </main>
    );
}
