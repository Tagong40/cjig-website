import Image from 'next/image';
import type { Person } from '@/lib/content';

export function Portrait({ person, sizes }: { person: Person; sizes: string }) {
  return (
    <div className="portrait">
      {person.photo ? <Image src={person.photo} alt={`Portrait of ${person.name}`} fill sizes={sizes} /> : <span>Portrait to come</span>}
    </div>
  );
}

export function PersonCard({ person }: { person: Person }) {
  return (
    <article className="person-card">
      <Portrait person={person} sizes="(max-width: 700px) 100vw, 280px" />
      <h3>{person.name}</h3>
      <p className="meta">{person.role}</p>
      {person.linkedin && <a className="text-link" href={person.linkedin}>LinkedIn<span className="visually-hidden">: {person.name}</span></a>}
      {person.bio && (
        <details>
          <summary>Biography</summary>
          <p className="pre-line">{person.bio}</p>
        </details>
      )}
    </article>
  );
}
