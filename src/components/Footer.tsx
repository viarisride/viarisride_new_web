import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import { COMPANY_INFO, type LegalSectionId } from '../data/companyInfo';
import LegalModal from './LegalModal';
import '../styles/footer.css';

const groups = [
  {
    title: 'Product',
    links: [
      { label: 'Daily commute', href: '#experiences' },
      { label: 'Intercity travel', href: '#viaris-features' },
      { label: 'Communities', href: '#communities' },
      { label: 'Impact calculator', href: '#impact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Viaris', href: '#home' },
      { label: 'Brand ownership', href: '#brand-ownership', legalId: 'brand-ownership' as LegalSectionId },
      { label: 'Partner your community', href: '#community-registration' },
      { label: 'Contact us', href: '#contact-us' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Privacy policy', href: '#privacy', legalId: 'privacy' as LegalSectionId },
      { label: 'Terms of service', href: '#terms', legalId: 'terms' as LegalSectionId },
      { label: 'Community guidelines', href: '#community-guidelines', legalId: 'community-guidelines' as LegalSectionId },
      { label: 'Admin panel', href: COMPANY_INFO.adminPortalUrl, external: true },
    ],
  },
];

const HASH_TO_LEGAL: Record<string, LegalSectionId> = {
  '#brand-ownership': 'brand-ownership',
  '#privacy': 'privacy',
  '#terms': 'terms',
  '#community-guidelines': 'community-guidelines',
};

function readLegalHash(): LegalSectionId | null {
  if (typeof window === 'undefined') return null;
  return HASH_TO_LEGAL[window.location.hash.toLowerCase()] ?? null;
}

export default function Footer() {
  const [activeLegal, setActiveLegal] = useState<LegalSectionId | null>(readLegalHash);

  useEffect(() => {
    const onHashChange = () => setActiveLegal(readLegalHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function openLegal(section: LegalSectionId, event?: React.MouseEvent) {
    event?.preventDefault();
    setActiveLegal(section);
    window.history.replaceState(null, '', `#${section}`);
  }

  function closeLegal() {
    setActiveLegal(null);
    if (readLegalHash()) {
      window.history.replaceState(null, '', '#contact-us');
    }
  }

  return (
    <footer className="vr-footer" aria-label="Viaris Ride footer">
      <div className="vr-footer__inner">
        <a className="vr-footer__brand" href="#home" aria-label="Viaris home">
          <img className="vr-footer__logo" src="/images/logo.jpeg" alt="Viaris Ride" />
        </a>

        <div className="vr-footer__main">
          <div className="vr-footer__statement">
            <p className="vr-footer__eyebrow"><span /> GO FURTHER, TOGETHER</p>
            <h2>Shared journeys<br />for a smarter,<br /><em>cleaner tomorrow.</em></h2>
            <p className="vr-footer__description">
              Carpool, commute, and travel together. Save money, reduce emissions, and make every ride more meaningful.
            </p>
          </div>

          <nav className="vr-footer__navigation" aria-label="Footer navigation">
            {groups.map((group) => (
              <div className="vr-footer__group" key={group.title}>
                <h3>{group.title}</h3>
                {group.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={'external' in link && link.external ? '_blank' : undefined}
                    rel={'external' in link && link.external ? 'noreferrer' : undefined}
                    onClick={
                      'legalId' in link && link.legalId
                        ? (event) => openLegal(link.legalId!, event)
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <div className="vr-footer__app">
            <span className="vr-footer__app-kicker">YOUR NEXT JOURNEY STARTS HERE</span>
            <h3>Take Viaris<br />with you.</h3>
            <p>Find your people. Share the road. Make every journey count.</p>
            <a className="vr-footer__app-link" href="#get-app">
              Explore the app <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <section
          className="vr-footer__corporate"
          id="contact-us"
          aria-labelledby="vr-corporate-heading"
        >
          <div className="vr-footer__entity">
            <p className="vr-footer__corporate-kicker">
              <Building2 size={13} aria-hidden="true" />
              BRAND OWNERSHIP &amp; LEGAL ENTITY
            </p>
            <h3 id="vr-corporate-heading">
              <strong>{COMPANY_INFO.brandName}</strong> is a product of{' '}
              <strong>{COMPANY_INFO.legalEntityName}</strong>
            </h3>
            <p className="vr-footer__entity-copy">
              {COMPANY_INFO.relationshipSummary} {COMPANY_INFO.relationshipDetail}
            </p>
            <div className="vr-footer__entity-meta">
              <span>Entity: {COMPANY_INFO.entityType}</span>
              <span>CIN: {COMPANY_INFO.cin}</span>
              <a
                href="#brand-ownership"
                onClick={(event) => openLegal('brand-ownership', event)}
              >
                Brand &amp; Identity Declaration <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="vr-footer__contact">
            <p className="vr-footer__corporate-kicker">
              <Mail size={13} aria-hidden="true" />
              OFFICIAL CONTACT &amp; PORTALS
            </p>
            <div className="vr-footer__org-summary">
              <strong>{COMPANY_INFO.legalEntityName}</strong>
              <span>{COMPANY_INFO.entityType} · CIN: {COMPANY_INFO.cin}</span>
            </div>
            <div className="vr-footer__contact-links">
              <a href={`mailto:${COMPANY_INFO.contactEmail}`}>
                <Mail size={14} aria-hidden="true" />
                {COMPANY_INFO.contactEmail}
              </a>
              <a href={COMPANY_INFO.websiteUrl} target="_blank" rel="noreferrer">
                <Globe size={14} aria-hidden="true" />
                {COMPANY_INFO.websiteHost}
              </a>
            </div>
            <div className="vr-footer__admin-wrap">
              <a
                className="vr-footer__admin-link"
                href={COMPANY_INFO.adminPortalUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ShieldCheck size={15} aria-hidden="true" />
                Admin Panel
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>

      <div className="vr-footer__bottom">
        <span className="vr-footer__copyright">
          © {new Date().getFullYear()} {COMPANY_INFO.legalEntityName} · Brand: {COMPANY_INFO.brandName} ({COMPANY_INFO.displayBrandName}). All rights reserved.
        </span>
        <nav className="vr-footer__legal" aria-label="Legal">
          <a href="#brand-ownership" onClick={(e) => openLegal('brand-ownership', e)}>Brand ownership</a>
          <span aria-hidden="true">/</span>
          <a href="#privacy" onClick={(e) => openLegal('privacy', e)}>Privacy policy</a>
          <span aria-hidden="true">/</span>
          <a href="#terms" onClick={(e) => openLegal('terms', e)}>Terms of service</a>
          <span aria-hidden="true">/</span>
          <a href="#community-guidelines" onClick={(e) => openLegal('community-guidelines', e)}>Community guidelines</a>
        </nav>
        <div className="vr-footer__social" aria-label="Social media">
          <span aria-hidden="true"><Instagram size={19} /></span>
          <span aria-hidden="true"><Linkedin size={19} /></span>
          <span aria-hidden="true"><Youtube size={20} /></span>
        </div>
      </div>

      <LegalModal
        activeSection={activeLegal}
        onSelectSection={(id) => openLegal(id)}
        onClose={closeLegal}
      />
    </footer>
  );
}
