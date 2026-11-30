import Link from "./site-link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { blogCopy, blogPostPath, getBlogPosts, getBlogImageSize, type BlogPost } from "@/lib/blog";
import { markets, type MarketKey } from "@/lib/markets";

export function BlogMeta({ market, post, showDate = false }: { market: MarketKey; post: BlogPost; showDate?: boolean }) {
  const copy = blogCopy[market];
  const date = new Intl.DateTimeFormat(markets[market].locale, { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Ljubljana" }).format(new Date(`${post.date}T12:00:00Z`));
  return <div className="blog-meta"><span><Clock3 size={14} aria-hidden="true" />{post.readMinutes} {copy.minutesLabel}</span>{showDate && <span>{copy.dateLabel} <time dateTime={post.date}>{date}</time></span>}</div>;
}

export function BlogPreview({ market }: { market: MarketKey }) {
  const copy = blogCopy[market];
  return <section id="blog" className="blog-preview section shell" aria-labelledby="blog-preview-title">
    <div className="section-heading" data-motion="rise"><div><p className="eyebrow">{copy.label}</p><h2 id="blog-preview-title">{copy.homeTitle}</h2><p>{copy.homeIntro}</p></div><Link className="text-link" href={`/${market}/blog`}>{copy.allArticles}<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    <div className="blog-preview-grid">{getBlogPosts(market).map((post, index) => <BlogPreviewCard market={market} post={post} index={index} key={post.key} />)}</div>
  </section>;
}

export function BlogPreviewCard({ market, post, index = 0 }: { market: MarketKey; post: BlogPost; index?: number }) {
  return <Link className="blog-preview-item" href={blogPostPath(market, post.key)} aria-label={post.title} data-motion="rise" data-motion-order={index}>
    <span className="blog-preview-image"><img src={post.image} alt="" {...getBlogImageSize(post.image)} loading="lazy" /></span>
    <div className="blog-preview-copy"><span className="blog-category">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div className="blog-preview-meta"><BlogMeta market={market} post={post} /><ArrowUpRight size={18} aria-hidden="true" /></div></div>
  </Link>;
}

export function BlogContact({ market, href }: { market: MarketKey; href?: string }) {
  const copy = blogCopy[market];
  return <section className="blog-contact contact-section section shell" aria-labelledby="blog-contact-title"><div className="contact-banner" data-motion="rise"><div className="contact-copy"><p className="eyebrow">{markets[market].brand}</p><h2 id="blog-contact-title">{copy.ctaTitle}</h2><p>{copy.ctaDescription}</p></div><Link className="button button-dark" href={href ?? `/${market}/upit`}>{copy.ctaLabel}<ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>;
}
