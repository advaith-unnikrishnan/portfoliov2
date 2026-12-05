import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogLayout from "../../components/BlogLayout";
import { getPostData, getSortedPostsData } from "../../../lib/posts";

export async function generateStaticParams() {
  return getSortedPostsData().map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }) {
  const post = await getPostData(params.id);
  return {
    title: `${post.title} | Advaith U`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${params.id}` },
  };
}

export default async function Post({ params }) {
  const postData = await getPostData(params.id);
  return (
    <BlogLayout>
      <Link href="/blog" className="back-link">
        <ArrowLeft size={15} aria-hidden="true" /> all posts
      </Link>
      <article className="post">
        <h1>{postData.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>
    </BlogLayout>
  );
}
