import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { Rings } from '@/components/rings';

export const metadata: Metadata = {
  title: 'About',
  description: 'Our vision, mission and values: a Ghana governed by the rule of law, where justice works for everyone.',
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <Rings />
        <div className="container">
          <h1>A Ghana where justice works for everyone.</h1>
          <p className="lead">CJIG is an independent, non-profit organisation supporting governance and legal reforms in Ghana through research, knowledge production, and civic action.</p>
        </div>
      </section>
      <section className="container section statement-pair">
        <Reveal>
          <h2>Our vision</h2>
          <p>A Ghana governed by the rule of law, where institutions are accountable, rights are protected, and justice works for everyone.</p>
        </Reveal>
        <Reveal step={1}>
          <h2>Our mission</h2>
          <p>We identify the constitutional issues that matter most to citizens and turn them into action. Through public awareness, targeted advocacy, and strategic litigation, we work to ensure Ghana’s Constitution is upheld.</p>
        </Reveal>
      </section>
      <Reveal className="container about-photo">
        <Image src="/images/photos/panel.jpg" alt="A woman speaking at a podium beside a panel of three seated speakers, with an audience in front" width={1000} height={750} sizes="(max-width: 1280px) 100vw, 1136px" />
      </Reveal>
      <section className="band-aqua">
        <div className="container split values">
          <Reveal as="figure">
            <Image src="/images/photos/constitution.jpg" alt="A man in a red hard hat holding a placard that reads Obey the Constitution, Mr. A-G" width={1024} height={683} sizes="(max-width: 900px) 100vw, 540px" />
            <figcaption>Photo: CDD-Ghana</figcaption>
          </Reveal>
          <Reveal step={1}>
            <h2>Our values</h2>
            <ul>
              <li>We are non-partisan.</li>
              <li>We take positions on issues, not parties.</li>
              <li>An independent Board oversees our work.</li>
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="container people-teaser">
        <Reveal>
          <h2>Meet the people behind CJIG</h2>
          <p>Our non-partisan board is composed of accomplished lawyers, business leaders, scholars, and journalists.</p>
        </Reveal>
        <Link href="/our-people" className="button">Board &amp; Leadership</Link>
      </section>
    </>
  );
}
