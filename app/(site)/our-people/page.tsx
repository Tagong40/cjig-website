import type { Metadata } from 'next';
import { PersonCard, Portrait } from '@/components/person-card';
import { Reveal } from '@/components/reveal';
import { getPeople } from '@/lib/content';

export const metadata: Metadata = { title: 'Our People', description: 'The board, executive team and staff of the Civic Justice Initiative-Ghana.' };

export default async function PeoplePage() {
  const { board, directors, staff } = await getPeople();
  return (
    <>
      <section className="container page-intro">
        <h1>Board &amp; Leadership</h1>
        <div className="split lead">
          <p>Our non-partisan board is composed of accomplished lawyers, business leaders, scholars, and journalists. They all share a deep commitment to CJIG’s mission.</p>
          <p>CJIG is led by an Executive Team. The daily work of the organization is conducted by staff members in Accra.</p>
        </div>
      </section>
      <section className="container people-section">
        <h2>Board Members</h2>
        <div className="people-grid">{board.map((person, i) => <Reveal key={person.slug} step={i % 4}><PersonCard person={person} /></Reveal>)}</div>
      </section>
      <section className="container people-section">
        <h2>Executive &amp; Leadership Team</h2>
        {directors.map((person) => (
          <Reveal as="article" key={person.slug} className="director">
            <Portrait person={person} sizes="(max-width: 700px) 100vw, 412px" />
            <div>
              <h3>{person.name}</h3>
              <p className="director-role">{person.role}</p>
              {person.bio && <p className="pre-line">{person.bio}</p>}
              {person.linkedin && <a className="text-link" href={person.linkedin}>LinkedIn<span className="visually-hidden">: {person.name}</span></a>}
            </div>
          </Reveal>
        ))}
        <div className="people-grid">{staff.map((person, i) => <Reveal key={person.slug} step={i % 4}><PersonCard person={person} /></Reveal>)}</div>
      </section>
    </>
  );
}
