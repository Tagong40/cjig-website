import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = { title: 'Get Involved', description: 'Volunteer, partner with or support the Civic Justice Initiative-Ghana.' };

const roles: Record<string, string> = { volunteer: 'Volunteer', partner: 'Partner', donor: 'Donor' };

export default async function GetInvolvedPage({ searchParams }: { searchParams: Promise<{ as?: string | string[] }> }) {
  const { as } = await searchParams;
  return (
    <section className="container involved">
      <div>
        <h1>Get Involved</h1>
        <p className="lead">Join us in our efforts to support governance and legal reform in Ghana.</p>
        <figure>
          <Image src="/images/photos/group.jpg" alt="A group of young people cheering with raised fists at Black Star Square in Accra" width={1024} height={683} loading="eager" sizes="(max-width: 900px) 100vw, 540px" />
          <figcaption>Photo: CDD-Ghana</figcaption>
        </figure>
      </div>
      <div className="form-panel">
        <ContactForm defaultRole={typeof as === 'string' && Object.hasOwn(roles, as) ? roles[as] : undefined} />
      </div>
    </section>
  );
}
