import Image from 'next/image';
import Link from 'next/link';
import { ArticleCard } from '@/components/article-card';
import { HeroCarousel } from '@/components/hero-carousel';
import { Reveal } from '@/components/reveal';
import { Rings } from '@/components/rings';
import { formatDate, getArticles, getHome, getSettings } from '@/lib/content';

export default async function HomePage() {
  const [home, articles, settings] = await Promise.all([getHome(), getArticles(), getSettings()]);
  const slides = home.slides.flatMap(({ image, alt, credit, position }) => (image ? [{ image, alt, credit, position }] : []));
  const socials = [
    ['LinkedIn', settings.linkedin],
    ['Facebook', settings.facebook],
    ['Instagram', settings.instagram],
    ['YouTube', settings.youtube],
  ].filter((social): social is [string, string] => Boolean(social[1]));

  return (
    <>
      <HeroCarousel slides={slides} />

      <section className="container section home-about">
        <p className="section-label">About CJIG</p>
        <Reveal className="split">
          <h2 className="display">Ghana’s Constitution must be a living guarantee.</h2>
          <div>
            <p className="lead">
              CJIG is committed to advancing good governance and legal reform in Ghana through research, knowledge
              production, and strategic litigation. Guided by the belief that Ghana’s Constitution must be a living
              guarantee, we work to ensure the law protects every citizen and facilitates inclusive national development.
            </p>
            <Link href="/about" className="text-link">More about CJIG</Link>
          </div>
        </Reveal>
        <div className="split home-areas">
          <Reveal className="photo-fill">
            <Image src="/images/photos/meeting.jpg" alt="Two men in discussion at a long wooden conference table" fill sizes="(max-width: 900px) 100vw, 540px" />
          </Reveal>
          <div className="ruled-list">
            <Reveal>
              <h3>Research</h3>
              <p>We research and study the critical governance challenges that hinder inclusive development and publish clear and practical recommendations to assist policy makers in decision-making.</p>
            </Reveal>
            <Reveal>
              <h3>Education</h3>
              <p>We publish reports, discussion guides, and other educational materials to help shape national consciousness around the key issues constituting critical problem areas for inclusive development in Ghana. Our staff conduct educational tours and presentations for thousands of community groups, civic actors, professional associations and students every year.</p>
            </Reveal>
            <Reveal>
              <h3>Strategic litigation</h3>
              <p>We advance public-interest causes and protect constitutional rights through strategic litigation.</p>
            </Reveal>
            <Reveal>
              <h3>Partnerships</h3>
              <p>We build partnerships with lawmakers, civic groups, legal practitioners, and scholars to support policy advocacy.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="band-navy">
        <div className="container split">
          <Reveal>
            <h2 className="display">Join us in our efforts to support governance and legal reform in Ghana.</h2>
            <Link href="/get-involved" className="button button-white">Get involved</Link>
          </Reveal>
          <div className="ruled-list">
            <Reveal>
              <h3>Engage with our content</h3>
              <p>Share our knowledge products, retweet, and regram our posts. Follow CJIG:</p>
              <p className="social-links">{socials.map(([name, url]) => <a key={name} href={url}>{name}</a>)}</p>
            </Reveal>
            <Reveal>
              <h3>Donate</h3>
              <p>Support our work with a donation. Online giving is coming soon.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container section">
        <p className="section-label">Featured project</p>
        <Reveal as="article" className="featured-project">
          <div className="featured-art">
            <Rings />
            <Image src="/images/brand/full-white.png" alt="" width={1011} height={623} />
          </div>
          <div className="featured-text">
            <h2>Justice for cocoa farmers</h2>
            <p>CJIG is making the constitutional case for a cocoa market where farmers choose who they sell to.</p>
            <Link href="/our-work#cocoa" className="text-link">Read more</Link>
          </div>
        </Reveal>
      </section>

      <section className="container section section-joined">
        <div className="section-label has-link">
          <h2>News &amp; Perspectives</h2>
          <Link href="/news" className="text-link">View all news</Link>
        </div>
        <div className="card-grid">
          {articles.slice(0, 3).map((article, i) => (
            <Reveal key={article.slug} step={i}><ArticleCard article={article} compact /></Reveal>
          ))}
        </div>
        {home.updates.length > 0 && (
          <Reveal className="linkedin-panel">
            <div className="linkedin-intro">
              <h3>Latest on LinkedIn</h3>
              <p>Civic Justice Initiative-Ghana (CJIG)</p>
              {settings.linkedin && <a href={settings.linkedin} className="button button-outline">Follow CJIG</a>}
            </div>
            {home.updates.slice(0, 2).map((update) => (
              <div key={update.text}>
                <p>{update.text}</p>
                <p className="meta">{formatDate(update.date)}</p>
              </div>
            ))}
          </Reveal>
        )}
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>Stand with civic justice in Ghana.</h2>
          <div>
            <Link href="/get-involved?as=donor" className="button">Support our work</Link>
            <Link href="/get-involved?as=volunteer" className="button button-outline">Volunteer</Link>
          </div>
        </div>
      </section>
    </>
  );
}
