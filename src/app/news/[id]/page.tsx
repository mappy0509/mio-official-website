import { news } from '@/data/content';
import styles from './page.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return news.map((post) => ({
        id: post.id,
    }));
}

export default async function NewsDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = news.find((p) => p.id === id);

    if (!post) {
        notFound();
    }

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div className={styles.date}>{post.date}</div>
                    <h1 className={styles.title}>{post.title}</h1>
                </div>

                {post.image && (
                    <div className={styles.imageWrapper}>
                        <Image
                            src={post.image}
                            alt={post.title}
                            width={800}
                            height={500}
                            className={styles.image}
                        />
                    </div>
                )}

                <div className={styles.content}>
                    <p>{post.content}</p>
                </div>

                <div className={styles.backLink}>
                    <Link href="/news">&larr; ニュース一覧に戻る</Link>
                </div>
            </div>
        </main>
    );
}
