import Link from 'next/link';
import { news } from '@/data/content';
import FadeIn from '@/components/FadeIn';
import styles from './page.module.css';

export default function NewsList() {
    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <FadeIn>
                    <h1 className={styles.pageTitle}>News</h1>
                </FadeIn>
                <div className={styles.newsList}>
                    {news.map((item, index) => (
                        <FadeIn key={item.id} delay={index * 0.1}>
                            <article className={styles.newsItem}>
                                <div className={styles.date}>{item.date}</div>
                                <div className={styles.content}>
                                    <Link href={`/news/${item.id}`} className={styles.title}>
                                        {item.title}
                                    </Link>
                                    <p className={styles.excerpt}>{item.content.substring(0, 60)}...</p>
                                </div>
                            </article>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </main>
    );
}
