import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MinimalFooter } from '@/components/Footer';
import FriendsMarquee from '@/components/FriendsMarquee';

function getPosts() {
  const dir = path.join(process.cwd(), 'content/blog');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(filename => {
      const raw = fs.readFileSync(path.join(dir, filename), 'utf8');
      const { data } = matter(raw);
      return { slug: filename.replace('.md', ''), ...data };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export default function BlogPage() {
  const posts = getPosts();

  return (
    <>
      <style>{`
        .blog-heading {
          text-align: center;
          margin: 0 auto 56px;
          max-width: 700px;
        }
        .blog-heading h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(42px, 7vw, 76px);
          line-height: 0.94;
          font-weight: 400;
          letter-spacing: -1.5px;
          color: #54161D;
        }
        .blog-list {
          display: flex;
          flex-direction: column;
          max-width: 980px;
          margin: 0 auto;
        }
        .post-card {
          display: grid;
          grid-template-columns: minmax(180px, 30%) 1fr;
          gap: clamp(22px, 4vw, 48px);
          align-items: center;
          padding: 28px 0;
          text-decoration: none;
          color: inherit;
          transition: opacity 0.2s ease;
        }
        .post-card:hover { opacity: 0.78; }
        .post-cover {
          width: 100%;
          aspect-ratio: 16 / 10;
          background: rgba(84,22,29,0.06);
          overflow: hidden;
        }
        .post-cover img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .post-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 18px;
          margin-bottom: 12px;
        }
        .post-date {
          font-family: 'Cinzel', serif;
          font-size: 9px;
          letter-spacing: 1.5px;
          color: rgba(84,22,29,0.48);
        }
        .post-tag {
          font-family: 'Cormorant Garamond', serif;
          font-size: 15px;
          font-style: italic;
          color: rgba(84,22,29,0.72);
        }
        .post-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(24px, 3vw, 32px);
          font-weight: 500;
          color: #54161D;
          line-height: 1.12;
          margin-bottom: 10px;
        }
        .post-excerpt {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 14px;
          color: rgba(84,22,29,0.68);
          line-height: 1.7;
        }
        @media (max-width: 640px) {
          .blog-heading { margin-bottom: 40px; }
          .post-card {
            grid-template-columns: 1fr;
            gap: 18px;
            padding: 22px 0;
          }
          .post-cover { aspect-ratio: 16 / 9; }
        }
      `}</style>

      <div style={{ padding: 'clamp(60px, 8vw, 100px) calc(var(--border-width) + 48px)' }}>
        <header className="blog-heading" aria-label="My Blog">
          <h1>MY BLOG</h1>
        </header>

        {posts.length === 0 ? (
          <p style={{ color: 'rgba(84,22,29,0.4)', fontFamily: "'Cormorant Garamond', serif", fontSize: '20px' }}>
            Posts coming soon.
          </p>
        ) : (
          <div className="blog-list">
            {posts.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="post-card">
                <div className="post-cover">
                  {post.cover && (
                    <img src={post.cover} alt="" />
                  )}
                </div>
                <div>
                  <div className="post-meta">
                    <p className="post-date">
                      {new Date(post.date).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}
                    </p>
                    {post.tag && (
                      <span className="post-tag">{post.tag}</span>
                    )}
                  </div>
                  <h2 className="post-title">
                    {post.title}
                  </h2>
                  <p className="post-excerpt">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <FriendsMarquee />
      <MinimalFooter />
    </>
  );
}