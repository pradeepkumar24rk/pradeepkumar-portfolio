import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Footer from "../Footer/Footer";
import blogPosts from "./posts";
import "./Blog.css";

const BlogHeader = () => (
  <header className="blog-header">
    <Link className="blog-brand" to="/">
      P<span>.</span>
      <span className="blog-brand-name">Pradeepkumar</span>
    </Link>
    <nav aria-label="Blog navigation">
      <Link to="/blog">Writing</Link>
      <Link to="/">Portfolio</Link>
    </nav>
  </header>
);

const BlogLayout = ({ children }) => (
  <div className="blog-page">
    <BlogHeader />
    {children}
    <Footer />
  </div>
);

export const BlogIndex = () => {
  useEffect(() => {
    document.title = "System Design Notes | Pradeepkumar";
  }, []);

  return (
    <BlogLayout>
      <main className="blog-main" id="main-content">
        <header className="blog-intro">
          <p className="section-kicker">Notes from the backend</p>
          <h1>
            System design,
            <br />
            <span>made practical.</span>
          </h1>
          <p>
            Design notes on resilient APIs, streaming systems, cloud services,
            and AI workflows — grounded in the tools I work with.
          </p>
        </header>
        <section className="blog-grid" aria-label="System design articles">
          {blogPosts.map((post, index) => (
            <article className="blog-card" key={post.slug}>
              <p className="blog-card-meta">
                <span>{post.category}</span>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </p>
              <h2>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="blog-card-summary">{post.summary}</p>
              <ul className="blog-tags" aria-label="Topics">
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link className="blog-read-link" to={`/blog/${post.slug}`}>
                Read the design notes <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </section>
      </main>
    </BlogLayout>
  );
};

export const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  useEffect(() => {
    document.title = post
      ? `${post.title} | Pradeepkumar`
      : "System Design Notes | Pradeepkumar";
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <BlogLayout>
      <main className="blog-main blog-article" id="main-content">
        <Link className="blog-back-link" to="/blog">
          <span aria-hidden="true">←</span> All articles
        </Link>
        <header className="article-header">
          <p className="section-kicker">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="article-summary">{post.summary}</p>
          <ul className="blog-tags" aria-label="Topics">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </header>
        <div className="article-content">
          {post.sections.map((section) => (
            <section className="article-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs &&
                section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              {section.flow && (
                <ol className="architecture-flow" aria-label="System flow">
                  {section.flow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
              {section.points && (
                <ul className="article-points">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <aside className="article-takeaway">
            <p className="section-kicker">Key takeaway</p>
            <p>{post.takeaway}</p>
          </aside>
        </div>
      </main>
    </BlogLayout>
  );
};
