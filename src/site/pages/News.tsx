import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { PageHead, useTitle } from "../parts";
import { fetchPost, fetchPosts, type BlogPost } from "../../lib/api";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function News() {
  useTitle("News");
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { fetchPosts(true).then(setPosts).catch(() => setError("The news could not be loaded. Check the connection and refresh the page.")); }, []);

  return (
    <>
      <PageHead title="News from the school." lead="Notices, results and fixtures, posted by the school office." />
      <section className="section--s">
        <div className="container">
          {error ? (
              <div style={{ display: "grid", gap: "var(--space-lg)" }}>
                <p className="lead">{error}</p>
                <p><Link className="link" to="/contact">Contact the office instead</Link></p>
              </div>
            )
            : posts === null ? <p className="muted" role="status">Loading the news…</p>
            : posts.length === 0 ? (
              <div style={{ display: "grid", gap: "var(--space-lg)" }}>
                <p className="lead">Nothing has been posted yet. Notices will appear here as the office publishes them.</p>
                <p><Link className="link" to="/contact">Ask the office</Link></p>
              </div>
            )
            : (
              <ul className="posts">
                {posts.map((p) => (
                  <li key={p.id}>
                    <Link to={`/news/${p.id}`}>
                      <time dateTime={p.created_at}>{day(p.created_at)}</time>
                      <div><h3>{p.title}</h3>{p.excerpt && <p className="muted">{p.excerpt}</p>}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
        </div>
      </section>
    </>
  );
}

export function NewsPost() {
  const { id = "" } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { fetchPost(id).then(setPost).catch(() => setError("This notice could not be found.")); }, [id]);
  useTitle(post?.title ?? "News");

  return (
    <section className="page-head">
      <div className="container">
        <p><Link className="link" to="/news">All news</Link></p>
        {error ? <p className="lead" style={{ marginTop: "var(--space-xl)" }}>{error}</p>
          : !post ? <p className="muted" role="status" style={{ marginTop: "var(--space-xl)" }}>Loading…</p>
          : (
            <article className="article" style={{ marginTop: "var(--space-xl)" }}>
              <time className="caption" dateTime={post.created_at}>{day(post.created_at)}</time>
              <h1 style={{ fontSize: "var(--text-display-s)", marginTop: "var(--space-sm)" }}>{post.title}</h1>
              {post.content.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}
            </article>
          )}
      </div>
    </section>
  );
}
