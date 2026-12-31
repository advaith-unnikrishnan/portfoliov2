import Link from "next/link";
import BlogLayout from "../components/BlogLayout";
import { getSortedPostsData } from "../../lib/posts";

export const metadata = {
  title: "Blog | Advaith U",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const posts = getSortedPostsData();

  return (
    <BlogLayout>
      <h1>blog</h1>
      <p className="lead">notes on the road so far: communities, career breaks and turning points.</p>
      <ol className="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="post-link">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
              <div>
                <h2>{post.title}</h2>
                {post.excerpt && <p>{post.excerpt}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </BlogLayout>
  );
}
