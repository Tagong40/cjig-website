import Image from 'next/image';
import Link from 'next/link';
import { getSettings } from '@/lib/content';

export async function SiteFooter() {
  const { address, poBox, email, phone, linkedin } = await getSettings();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-columns">
          <div>
            <Image src="/images/brand/logo-white.png" alt="CJIG, Civic Justice Initiative Ghana" width={720} height={204} className="footer-logo" />
            <p className="footer-tagline">Knowledge for Reform.<br />Action for Civic Justice.</p>
          </div>
          <address>
            <strong>Address</strong>
            <span className="pre-line">{address}</span>
            {poBox && <span>P.O. Box {poBox}</span>}
          </address>
          <div className="footer-contact">
            <strong>Contact</strong>
            {email && <span>{email.includes('@') ? <a href={`mailto:${email}`}>{email}</a> : `Email ${email}`}</span>}
            {phone && <span>{/\d/.test(phone) ? <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a> : `Phone ${phone}`}</span>}
            <span className="footer-links">
              <Link href="/get-involved">Contact Us</Link>
              {linkedin && <a href={linkedin}>LinkedIn</a>}
            </span>
          </div>
        </div>
        <p className="footer-legal">
          © {new Date().getFullYear()} Civic Justice Initiative-Ghana. An independent, non-profit organisation.
        </p>
      </div>
    </footer>
  );
}
