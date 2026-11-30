import Link from "./site-link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { blogCopy, blogPosts, blogPostPath, getBlogImageSize, type BlogPost } from "@/lib/blog";
import { getBlogSources } from "@/lib/blog-sources";
import type { MarketKey } from "@/lib/markets";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";
import { MotionSurface } from "./motion-surface";
import { BlogContact, BlogMeta } from "./blog-shared";
import { ArticleContents } from "./article-contents";

export function BlogArticle({ market, post }: { market: MarketKey; post: BlogPost }) {
  const copy = blogCopy[market], sources = getBlogSources(post.sourceIds);
  const enquiry = post.key === "first-steps" ? `/${market}/upit?tema=work` : post.key === "work-permits" ? `/${market}/upit?tema=permit` : `/${market}/upit`;
  return <>
    <a className="skip-link" href="#sadrzaj">{market === "si" ? "Preskoči na vsebino" : "Preskoči na sadržaj"}</a>
    <Header market={market} current="blog" />
    <MotionSurface key={`${market}-${post.key}`}><main id="sadrzaj" className="article-page">
      <header className="article-heading shell">
        <nav className="blog-breadcrumb" aria-label={copy.backToBlog}><Link href={`/${market}/blog`}><ArrowLeft size={15} aria-hidden="true" />{copy.backToBlog}</Link></nav>
        <span className="blog-category">{post.category}</span><h1 data-motion="hero">{post.title}</h1><p className="article-deck" data-motion="hero" data-motion-order="1">{post.excerpt}</p><BlogMeta market={market} post={post} showDate />
      </header>
      <div className="article-cover shell"><img src={post.image} alt="" {...getBlogImageSize(post.image)} fetchPriority="high" data-motion="hero-image" /></div>
      <div className="article-layout section shell">
        <ArticleContents title={copy.contents} sections={post.sections.map(({ id, title }) => ({ id, title }))} />
        <article className="article-content" aria-label={post.title}>
          {post.sections.map((section) => <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}><h2 id={`${section.id}-title`}>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets?.length ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}</section>)}
          <section id="official-sources" className="article-sources" aria-labelledby="article-sources-title"><h2 id="article-sources-title">{copy.sources}</h2><p>{copy.sourceNote}</p><ul>{sources.map((source) => <li key={source.id}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={14} aria-hidden="true" /></a></li>)}</ul></section>
        </article>
      </div>
      <section className="article-related section shell" aria-labelledby="article-related-title"><div className="section-heading" data-motion="rise"><h2 id="article-related-title">{copy.relatedArticles}</h2></div><div className="blog-preview-grid">{post.related.map((key, index) => {
        const related = blogPosts[market][key];
        return <Link className="blog-preview-item" key={key} href={blogPostPath(market, key)} aria-label={related.title} data-motion="rise" data-motion-order={index}><span className="blog-category">{related.category}</span><h3>{related.title}</h3><div className="blog-preview-meta"><BlogMeta market={market} post={related} /><ArrowUpRight size={18} aria-hidden="true" /></div></Link>;
      })}</div></section>
      <BlogContact market={market} href={enquiry} />
    </main></MotionSurface>
    <SiteFooter market={market} />
  </>;
}
