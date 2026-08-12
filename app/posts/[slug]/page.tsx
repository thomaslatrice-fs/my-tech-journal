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
    <main>
      <Link href="/">← Back to All Posts</Link>

      <article>
        <h1>{post.title}</h1>
        <p>{post.date}</p>

        <div
          dangerouslySetInnerHTML={{
            __html: post.contentHtml,
          }}
        />
      </article>
    </main>
  );
}
