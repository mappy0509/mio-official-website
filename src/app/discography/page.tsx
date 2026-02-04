import Image from 'next/image';
import { discography } from '@/data/content';
import FadeIn from '@/components/FadeIn';
import styles from './page.module.css';

export default function Discography() {
    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <FadeIn>
                    <h1 className={styles.pageTitle}>Discography</h1>
                </FadeIn>
                <div className={styles.grid}>
                    {discography.map((item, index) => (
                        <FadeIn key={item.id} delay={index * 0.1}>
                            <div className={styles.item}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={item.coverImage}
                                        alt={item.title}
                                        width={300}
                                        height={300}
                                        className={styles.image}
                                    />
                                </div>
                                <div className={styles.info}>
                                    <h3 className={styles.title}>{item.title}</h3>
                                    <p className={styles.meta}>
                                        {item.releaseDate} / {item.type}
                                    </p>
                                    <ul className={styles.trackList}>
                                        {item.tracks.map((track, i) => (
                                            <li key={i}>{track}</li>
                                        ))}
                                    </ul>
                                    <p className={styles.description}>{item.description}</p>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </main>
    );
}
