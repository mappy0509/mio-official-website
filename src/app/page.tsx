import HeroSlider from '@/components/HeroSlider';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import { news } from '@/data/content';
import styles from './page.module.css';

export default function Home() {
  const latestNews = news.slice(0, 3); // Top 3 news

  return (
    <main className={styles.main}>
      <HeroSlider />

      <section className={styles.section}>
        <FadeIn>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Latest News</h2>
            <div className={styles.newsList}>
              {latestNews.map((item, index) => (
                <FadeIn key={item.id} delay={index * 0.1}>
                  <article className={styles.newsItem}>
                    <span className={styles.date}>{item.date}</span>
                    <Link href={`/news/${item.id}`} className={styles.newsTitle}>
                      {item.title}
                    </Link>
                  </article>
                </FadeIn>
              ))}
            </div>
            <div className={styles.moreLink}>
              <Link href="/news">ニュース一覧を見る &rarr;</Link>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <FadeIn>
            <h2 className={styles.sectionTitle}>About</h2>
            <p className={styles.aboutText}>
              風が吹き、私は歌う。<br />
              日常の忘れ去られた小さな瞬間を切り取って。
            </p>
            <div className={styles.moreLink}>
              <Link href="/history">プロフィールを見る &rarr;</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
