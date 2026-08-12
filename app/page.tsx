import Link from "next/link";
import { getSortedPostsData } from "../lib/posts";

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <>
      <header>
        <nav>
          <strong>Latrice's Tech Journal</strong>
          <Link href="/">Home</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>
            <span className="ideas">Ideas.</span>{" "}
            <span className="code">Code.</span>{" "}
            <span className="progress">Progress.</span>
          </h1>
          <p>
            A journal documenting what I am learning, building, and discovering
            throughout my journey in web development.
          </p>
        </section>

        <section className="posts-grid">
          {posts.map((post, index) => {
            const colorClass =
              index === 0 ? "blue" : index === 1 ? "green" : "orange";

            return (
              <article className={`post-card ${colorClass}`} key={post.slug}>
                <div>
                  <p className="post-date">{post.date}</p>
                  <h2>{post.title}</h2>
                </div>

                <Link className="read-more" href={`/posts/${post.slug}`}>
                  Read article →
                </Link>
              </article>
            );
          })}
        </section>

        <footer>© 2026 Tech Journal · Built with Next.js</footer>
      </main>
    </>
  );
}
