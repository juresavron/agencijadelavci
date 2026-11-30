import Link from "./site-link";
import { ArrowUpRight } from "lucide-react";
import { blogCopy, blogPostPath, getBlogPosts, getBlogImageSize } from "@/lib/blog";
import type { MarketKey } from "@/lib/markets";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";
import { MotionSurface } from "./motion-surface";
import { BlogContact, BlogMeta } from "./blog-shared";

export function BlogIndex({ market }: { market: MarketKey }) {
  const copy = blogCopy[market];
  const [featured, ...posts] = getBlogPosts(market);
  return <>
    <a className="skip-link" href="#sadrzaj">{market === "si" ? "Preskoči na vsebino" : "Preskoči na sadržaj"}</a>
    <Header market={market} current="blog" />
    <MotionSurface key={market}><main id="sadrzaj" className="blog-page">
      <section className="blog-intro section shell" aria-labelledby="blog-title"><p className="eyebrow">{copy.label}</p><h1 id="blog-title" data-motion="hero">{copy.title}</h1><p data-motion="hero" data-motion-order="1">{copy.intro}</p></section>
      <section className="blog-feature shell" aria-labelledby="featured-title">
        <Link href={blogPostPath(market, featured.key)} className="blog-feature-image" aria-label={featured.title}><img className="blog-feature-photo" src={featured.image} alt="" {...getBlogImageSize(featured.image)} fetchPriority="high" data-motion="hero-image" /></Link>
        <div className="blog-feature-copy" data-motion="rise"><span className="blog-category">{featured.category}</span><h2 id="featured-title"><Link href={blogPostPath(market, featured.key)}>{featured.title}</Link></h2><p>{featured.excerpt}</p><BlogMeta market={market} post={featured} showDate /><Link className="text-link" href={blogPostPath(market, featured.key)}>{copy.readArticle}<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </section>
      <section className="blog-list section shell" aria-label={copy.allArticles}>{posts.map((post, index) => <article className="blog-card" key={post.key} data-motion="rise" data-motion-order={index}>
        <Link className="blog-card-image" href={blogPostPath(market, post.key)} aria-label={post.title}><img src={post.image} alt="" {...getBlogImageSize(post.image)} loading="lazy" /></Link>
        <div className="blog-card-copy"><span className="blog-category">{post.category}</span><h2><Link href={blogPostPath(market, post.key)}>{post.title}</Link></h2><p>{post.excerpt}</p><BlogMeta market={market} post={post} showDate /><Link className="text-link" href={blogPostPath(market, post.key)}>{copy.readArticle}<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </article>)}</section>
      <BlogContact market={market} />
    </main></MotionSurface>
    <SiteFooter market={market} />
  </>;
}
