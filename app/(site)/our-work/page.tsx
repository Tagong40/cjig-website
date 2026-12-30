import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = { title: 'Our Work', description: 'Research, education, strategic litigation and partnerships for governance and legal reform in Ghana.' };

export default function WorkPage() {
  return (
    <>
      <section className="container page-intro">
        <h1>From constitutional issue to action.</h1>
        <p className="lead">We identify the constitutional issues that matter most to citizens and work on them in four ways: research, education, strategic litigation and partnerships.</p>
      </section>
      <section className="work-areas" aria-label="What we do">
        <div className="is-navy">
          <Reveal>
            <h2>Research</h2>
            <p>We research and study the critical governance challenges that hinder inclusive development and publish clear and practical recommendations to assist policy makers in decision-making.</p>
          </Reveal>
        </div>
        <div className="is-aqua">
          <Reveal>
            <h2>Education</h2>
            <p>We publish reports, discussion guides, and other educational materials to help shape national consciousness around the key issues constituting critical problem areas for inclusive development in Ghana. Our staff conduct educational tours and presentations for thousands of community groups, civic actors, professional associations and students every year.</p>
          </Reveal>
        </div>
        <div className="is-grey">
          <Reveal>
            <h2>Strategic litigation</h2>
            <p>We advance public-interest causes and protect constitutional rights through strategic litigation.</p>
          </Reveal>
        </div>
        <div className="is-teal">
          <Reveal>
            <h2>Partnerships</h2>
            <p>We build partnerships with lawmakers, civic groups, legal practitioners, and scholars to support policy advocacy.</p>
          </Reveal>
        </div>
      </section>
      <section className="container section">
        <h2 className="section-label">Civic action in Ghana</h2>
        <Reveal as="figure" className="gallery">
          <div className="gallery-photos">
            <div><Image src="/images/photos/crowd.jpg" alt="Protesters in red holding placards, one reading Auditor-General, show your powers" fill sizes="(max-width: 900px) 100vw, 750px" /></div>
            <div><Image src="/images/photos/speaker.jpg" alt="A woman in a red headscarf speaking into a microphone" fill sizes="(max-width: 900px) 100vw, 380px" style={{ objectPosition: '60% 40%' }} /></div>
            <div><Image src="/images/photos/truck.jpg" alt="People in red T-shirts standing on a flatbed truck, one filming with a video camera" fill sizes="(max-width: 900px) 100vw, 380px" style={{ objectPosition: '40% 70%' }} /></div>
          </div>
          <figcaption>Citizens’ Coalition #RedMonday protest, September 2022. Photos: CDD-Ghana</figcaption>
        </Reveal>
      </section>
      <section id="cocoa" className="container section section-joined">
        <p className="section-label">Featured project</p>
        <Reveal className="split">
          <h2 className="display">Justice for cocoa farmers</h2>
          <p className="lead">CJIG is making the constitutional case for a cocoa market where farmers choose who they sell to, subject to taxes clearly defined in law.</p>
        </Reveal>
        {/* To add a project photo, put it in public/images/photos and place an <Image> here. */}
        <div className="project-points">
          <Reveal>
            <h3>An open market</h3>
            <p>Ending the single-buyer system so willing buyers can deal directly with farmers.</p>
          </Reveal>
          <Reveal step={1}>
            <h3>A fair price</h3>
            <p>Questioning a 70% guarantee tied to a price that COCOBOD declares for itself.</p>
          </Reveal>
          <Reveal step={2}>
            <h3>Freedom over farmland</h3>
            <p>Calling for the removal of Section 81(1)(a), which encumbers cocoa land and deters young farmers.</p>
          </Reveal>
        </div>
        <Link href="/news" className="button">Read our analysis</Link>
      </section>
    </>
  );
}
