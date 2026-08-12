import Link from "next/link";
import { getSortedPostsData } from "../lib/posts";

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <main>
      <h1>My Tech Journal</h1>
      <p>Thoughts and lessons from my web development studies.</p>

      {posts.map((post) => (
        <article key={post.slug}>
          <h2>{post.title}</h2>
          <p>{post.date}</p>

          <Link href={`/posts/${post.slug}`}>Read More</Link>
        </article>
      ))}
    </main>
  );
}
