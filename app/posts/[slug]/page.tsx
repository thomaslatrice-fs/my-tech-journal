import Link from "next/link";
import { getPostData, getSortedPostsData } from "../../../lib/posts";

export function generateStaticParams() {
  const posts = getSortedPostsData();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostData(slug);

  return (
    <>
      <header>
        <nav>
          <strong>Tech Journal</strong>
          <Link href="/">Home</Link>
        </nav>
      </header>

      <main className="post-page">
        <Link className="back-link" href="/">
          ← Back to all posts
        </Link>

        <article>
          <p className="post-date">{post.date}</p>

          <h1>{post.title}</h1>

          <div
            dangerouslySetInnerHTML={{
              __html: post.contentHtml,
            }}
          />
        </article>
      </main>
    </>
  );
}
